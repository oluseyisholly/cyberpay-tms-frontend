import { useState, useEffect } from "react";
import {
  Box,
  TableRow,
  TableBody,
  TableCell,
  TableHead,
  TablePagination,
  CircularProgress,
  IconButton,
} from "@mui/material";
import dayjs from "dayjs";
import DateRangeFilter from "app/components/DateRangeFilter";
import CustomSearchInput from "app/components/SearchInput";
import CustomButton from "app/components/Button";
import {
  StyledButtonWrapper,
  StyledTable,
  StyledTableSection1,
} from "app/views/styles";
import apiCall2 from "app/utils/apiCall2";
import {
  GETBANKTRANSFER,
  GETBANKTRANSFERREPORT,
  GETMERCHANTBANKTRANSFER,
  GETMERCHANTBANKTRANSFERREPORT,
} from "app/auth/Constants";
import { showToastError } from "app/components/Toast/ToastNotification";
import {
  debounceTimer,
  formatDateTime,
  refreshTimer,
  seperateDateTime,
} from "app/utils/utils";
import VisibilityIcon from "@mui/icons-material/Visibility";
import CustomModal from "app/components/CustomModal";
import View from "./view";
import { authRoles } from "app/auth/authRoles";
import useAuth from "app/hooks/useAuth";
import { useCallback } from "react";
import { debounce } from "lodash";

export default function RecieptTable() {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(50);
  const [BankTransfer, setBankTransfer] = useState([]);
  const [loading, setLoading] = useState(false);
  const [filteredBankTransfer, setFilteredBankTransfer] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [dateRange, setDateRange] = useState([dayjs(), dayjs()]);
  const [totalrecords, setTotalRecords] = useState(0);
  const [transaction, setTransactionData] = useState("");
  const [openViewTransactions, setOpenViewTransactions] = useState(false);
  const { role } = useAuth();

  const handleAllFilter = async (
    per_page,
    searchQuery,
    dateRange,
    page = 0,
    hardrefresh = true
  ) => {
    setLoading(true && hardrefresh);
    const instance = apiCall2({ useFormData: false });

    const endpoint =
      authRoles.merchantRole === role
        ? GETMERCHANTBANKTRANSFER
        : GETBANKTRANSFER;

    try {
      const response = await instance.get(endpoint, {
        params: dateRange
          ? {
              per_page,
              searchQuery,
              startDate: dateRange[0]?.format("YYYY-MM-DD"),
              endDate: dateRange[1]?.format("YYYY-MM-DD"),
              page: page + 1, // API might expect a 1-based index for pages
            }
          : {
              per_page: rowsPerPage,
              searchQuery: searchTerm,
              page: page + 1, // API might expect a 1-based index for pages
            },
      });

      const sortedBankTransfer = response.data.data.sort(
        (a, b) => new Date(b.date_trans) - new Date(a.date_trans)
      );

      setBankTransfer(sortedBankTransfer);
      setFilteredBankTransfer(sortedBankTransfer);
      setTotalRecords(response.data.pageInfo.total);
    } catch (e) {
      const errorMessage =
        e?.response?.data?.message || "Failed to get Bank Transfers";
      showToastError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const refresh = () =>
    handleAllFilter(rowsPerPage, searchTerm, dateRange, page, false);

  useEffect(() => {
    handleAllFilter(rowsPerPage, searchTerm, dateRange, page);

    const interval = setInterval(() => {
      refresh();
    }, refreshTimer);

    return () => clearInterval(interval); //
  }, [searchTerm, dateRange, rowsPerPage, page]);

  const handleChangePage = async (_, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = async (event) => {
    const newRowsPerPage = +event.target.value;
    setRowsPerPage(newRowsPerPage);
    setPage(0);
  };
  const handleSearch = (term) => {
    setSearchTerm(term);
    setPage(0);
    handleAllFilter(rowsPerPage, term, dateRange, page);
  };

  const debouncedSearch = useCallback(
    debounce(handleSearch, debounceTimer),
    []
  );

  const handleDateRangeFilter = (range) => {
    setDateRange(range);
    handleAllFilter(rowsPerPage, searchTerm, range, page);
  };

  const HandleDownloadCSV = async () => {
    const instance = apiCall2({ useFormData: false }); // Use the same instance you used to fetch transactions
    try {
      const endpoint =
        authRoles.merchantRole === role
          ? GETMERCHANTBANKTRANSFERREPORT
          : GETBANKTRANSFERREPORT;

      const response = await instance.get(endpoint, {
        params: dateRange
          ? {
              searchQuery: searchTerm,
              startDate: dateRange[0]?.format("YYYY-MM-DD"),
              endDate: dateRange[1]?.format("YYYY-MM-DD"),
            }
          : {
              searchQuery: searchTerm,
            },
        responseType: "blob", // Set responseType to blob to handle binary data (CSV)
      });

      const blob = new Blob([response.data], {
        type: response.headers["content-type"],
      });
      const url = window.URL.createObjectURL(blob);

      // Download the file with a relevant filename
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute(
        "download",
        `bankTransfer_${new Date().toISOString()}.csv`
      );

      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (error) {
      showToastError("Failed to download the CSV file");
    }
  };

  const openViewModal = (data) => {
    setTransactionData(data);
    setOpenViewTransactions(true);
  };

  return (
    <>
      <StyledTableSection1>
        <DateRangeFilter
          value={dateRange}
          handleChange={handleDateRangeFilter}
        />

        <StyledButtonWrapper>
          <CustomSearchInput
            value={searchTerm}
            handleOnChange={(e) => debouncedSearch(e.target.value)} // Handle search input change
          />
          <CustomButton
            color={"primary"}
            text={"download CSV"}
            onClick={HandleDownloadCSV}
          />
        </StyledButtonWrapper>
      </StyledTableSection1>
      <Box overflow="auto">
        <StyledTable style={{ width: "1500px" }}>
          <TableHead>
            <TableRow>
              <TableCell align="left">Id</TableCell>
              <TableCell align="left">Merchant Name</TableCell>
              <TableCell align="left">Merchant Id</TableCell>
              <TableCell align="left">Terminal Id</TableCell>
              <TableCell align="left">Amount</TableCell>
              <TableCell align="left">Account</TableCell>
              <TableCell align="left">Transfer Client</TableCell>
              <TableCell align="left">Payer Acc.Name</TableCell>
              <TableCell align="left">Reference</TableCell>
              <TableCell align="left">Details</TableCell>
              <TableCell align="left">Transaction Time</TableCell>
              <TableCell align="left"></TableCell>

              {/* <TableCell minWidth={"200px"} align="left">
                Created Date
              </TableCell>
              <TableCell minWidth={"200px"} align="left">
                Created Time
              </TableCell>
              <TableCell minWidth={"200px"} align="left">
                Paid Date
              </TableCell>
              <TableCell minWidth={"200px"} align="left">
                Paid Time
              </TableCell> */}

              <TableCell width={"20px"}></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={20} align="center">
                  <CircularProgress />
                </TableCell>
              </TableRow>
            ) : BankTransfer.length === 0 ? (
              <TableRow>
                <TableCell colSpan={20} align="center">
                  No data to show
                </TableCell>
              </TableRow>
            ) : (
              filteredBankTransfer.map((transaction, index) => (
                <TableRow key={index}>
                  {" "}
                  <TableCell align="left">{transaction.id}</TableCell>
                  <TableCell align="left">
                    {transaction.merchant_name}
                  </TableCell>
                  <TableCell align="left">
                    {transaction?.bank_merchant?.merchantid}
                  </TableCell>
                  <TableCell align="left">
                    {transaction?.bank_merchant?.tid}
                  </TableCell>
                  <TableCell align="left">
                    {Number(transaction?.amount).toLocaleString()}
                  </TableCell>
                  <TableCell align="left">{transaction?.account}</TableCell>
                  <TableCell align="left">
                    {transaction?.bank_merchant?.bank_transfer_client}
                  </TableCell>
                  <TableCell align="left">
                    {transaction?.payer_account_name || "N/A"}
                  </TableCell>
                  <TableCell align="left">{transaction?.reference}</TableCell>
                  <TableCell align="left">{transaction?.details}</TableCell>
                  <TableCell align="left">
                    {formatDateTime(transaction?.created_at)}
                  </TableCell>
                  <TableCell align="">
                    <IconButton onClick={() => openViewModal(transaction)}>
                      <VisibilityIcon />
                    </IconButton>
                  </TableCell>
                  {/* <TableCell align="left">
                    {seperateDateTime(receipt.created_at, "date")}
                  </TableCell>
                  <TableCell align="left">
                    {seperateDateTime(receipt.created_at, "time")}
                  </TableCell>
                  <TableCell align="left">
                    {seperateDateTime(receipt.paid_at, "date")}
                  </TableCell>
                  <TableCell align="left">
                    {seperateDateTime(receipt.paid_at, "time")}
                  </TableCell> */}
                </TableRow>
              ))
            )}
          </TableBody>
        </StyledTable>
        <TablePagination
          sx={{ px: 2 }}
          page={page}
          component="div"
          rowsPerPage={rowsPerPage}
          count={totalrecords} // Use the total number of records
          onPageChange={handleChangePage}
          rowsPerPageOptions={[25, 50, 100]}
          onRowsPerPageChange={handleChangeRowsPerPage}
          nextIconButtonProps={{ "aria-label": "Next Page" }}
          backIconButtonProps={{ "aria-label": "Previous Page" }}
        />
      </Box>

      <CustomModal
        isModalOpen={openViewTransactions}
        onCancel={() => setOpenViewTransactions(false)}
        children={<View transactionData={transaction} />}
      />
    </>
  );
}
