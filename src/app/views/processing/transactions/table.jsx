import dayjs from "dayjs";
import React, { useState, useEffect } from "react";
import {
  Box,
  Table,
  styled,
  TableRow,
  TableBody,
  TableCell,
  TableHead,
  IconButton,
  Icon,
  Button,
  TablePagination,
  CircularProgress,
} from "@mui/material";
import VisibilityIcon from "@mui/icons-material/Visibility";
import DateRangeFilter from "app/components/DateRangeFilter";
import CustomSearchInput from "app/components/SearchInput";
import CustomButton from "app/components/Button";
import CustomModal from "app/components/CustomModal";
import View from "./view";
import {
  GETMERCHANTTRANSACTION,
  GETMERCHANTTRANSACTIONREPORT,
  GETTRANSACTION,
  GETTRANSACTIONREPORT,
} from "app/auth/Constants";
import apiCall2 from "app/utils/apiCall2";
import { showToastError } from "app/components/Toast/ToastNotification";
import { saveAs } from "file-saver"; // Import the file-saver package
import { useProfile } from "app/contexts/ProfileContext";
import { StyledButtonWrapper, StyledTableSection1 } from "app/views/styles";
import useAuth from "app/hooks/useAuth";
import { authRoles } from "app/auth/authRoles";
import { useCallback } from "react";
import { debounceTimer } from "app/utils/utils";
import { debounce } from "lodash";
// STYLED COMPONENT
const StyledTable = styled(Table)(() => ({
  whiteSpace: "pre",
  minWidth: "1300px",
  "& thead": {
    "& tr": {
      "& th": {
        paddingLeft: 0,
        paddingRight: 0,
        fontSize: "14px",
        wordBreak: "normal",
      },
    },
  },
  "& tbody": {
    "& tr": {
      "& td": {
        paddingLeft: 0,
        textTransform: "capitalize",
        whiteSpace: "nowrap",
        overflow: "hidden",
        textOverflow: "ellipsis",
      },
    },
  },
}));

// Helper function to highlight search term
const highlightText = (text, searchTerm) => {
  const safeText = text || "";
  if (!searchTerm.trim()) return safeText;

  const parts = safeText.split(new RegExp(`(${searchTerm})`, "gi"));
  return parts.map((part, index) =>
    part.toLowerCase() === searchTerm.toLowerCase() ? (
      <span key={index} style={{ backgroundColor: "yellow" }}>
        {part}
      </span>
    ) : (
      part
    )
  );
};
export function TIME_From_Storage() {
  let TimeHour = localStorage.getItem("HOUR");
  let TimeMin = localStorage.getItem("MIN");
  let TimeSec = localStorage.getItem("SEC");

  if (TimeHour !== null) {
    return +TimeHour;
  } else if (TimeMin !== null) {
    return +TimeMin;
  } else if (TimeSec !== null) {
    return +TimeSec;
  }
}

export const getDefaultTimer = () => {
  const storedTimer = localStorage.getItem("RefreshTimer");
  return storedTimer ? Number(storedTimer) : 30000; // Default to 60 seconds (60000 ms)
};

// Function to set the timer to localStorage (e.g., when changed by the user)
export const setRefreshTimer = (newTimer) => {
  localStorage.setItem("RefreshTimer", newTimer);
};

export default function TransactionTable() {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(50); // Default to 50 rows per page
  const [openViewTransactions, setOpenViewTransactions] = useState(false);
  const [transactionData, setTransactionData] = useState(null);
  const { transactions, setTransactions } = useProfile();
  const [filteredTransactions, setFilteredTransactions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [dateRange, setDateRange] = useState([dayjs(), dayjs()]);
  const [totalrecords, setTotalRecords] = useState(0);
  const { role } = useAuth();

  const Refresh = async () => {
    setLoading(true);
    const instance = apiCall2({ useFormData: false });

    const endpoint =
      authRoles.merchantRole === role ? GETMERCHANTTRANSACTION : GETTRANSACTION;

    try {
      const response = await instance.get(endpoint, {
        params: dateRange
          ? {
              per_page: rowsPerPage,
              searchQuery: searchTerm,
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

      const sortedTransactions = response.data.data.sort(
        (a, b) => new Date(b.date_trans) - new Date(a.date_trans)
      );

      setTransactions(response.data.data);
      setFilteredTransactions(response.data.data);
      setTotalRecords(response.data.pageInfo.total);
    } catch (e) {
      const errorMessage =
        e?.response?.data?.message || "Failed to get transactions";
      showToastError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timerInterval = getDefaultTimer();
    const interval = setInterval(() => {
      Refresh();
    }, timerInterval);

    return () => clearInterval(interval); //
  }, [searchTerm, dateRange, rowsPerPage, page]);

  const handleAllFilter = async (
    per_page,
    searchQuery,
    dateRange,
    page = 0
  ) => {
    setLoading(true);
    const instance = apiCall2({ useFormData: false });

    const endpoint =
      authRoles.merchantRole === role ? GETMERCHANTTRANSACTION : GETTRANSACTION;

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
              per_page,
              searchQuery,
              page: page + 1, // API might expect a 1-based index for pages
            },
      });

      const sortedTransactions = response.data.data.sort(
        (a, b) => new Date(b.date_trans) - new Date(a.date_trans)
      );

      setTransactions(response.data.data);
      setFilteredTransactions(response.data.data);
      setTotalRecords(response.data.pageInfo.total);
    } catch (e) {
      const errorMessage =
        e?.response?.data?.message || "Failed to get transactions";
      showToastError(errorMessage);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    handleAllFilter(rowsPerPage, searchTerm, dateRange, page);
  }, [page, rowsPerPage, searchTerm, dateRange]);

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
    handleAllFilter(rowsPerPage, term, dateRange);
  };

  const debouncedSearch = useCallback(
    debounce(handleSearch, debounceTimer),
    []
  );

  const handleDateRangeFilter = (range) => {
    setDateRange(range);
    handleAllFilter(rowsPerPage, searchTerm, range, page);
  };
  const openViewModal = (data) => {
    setTransactionData(data);
    setOpenViewTransactions(true);
  };

  const HandleDownloadCSV = async () => {
    const instance = apiCall2({ useFormData: false });

    const endpoint =
      authRoles.merchantRole === role
        ? GETMERCHANTTRANSACTIONREPORT
        : GETTRANSACTIONREPORT; // Use the same instance you used to fetch transactions
    try {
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
        `transactions_${new Date().toISOString()}.csv`
      );

      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (error) {
      showToastError("Failed to download the CSV file");
    }
  };

  const handleManualRefresh = () => {
    Refresh(); // Fetch data on button click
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
            text={"download csv"}
            onClick={HandleDownloadCSV}
          />
          <CustomButton
            color={"primary"}
            text={"Refresh"}
            onClick={handleManualRefresh}
          />
        </StyledButtonWrapper>
      </StyledTableSection1>
      <Box overflow="auto">
        <StyledTable>
          <TableHead>
            <TableRow>
              <TableCell align="left" className="tablecellIndex">
                SN
              </TableCell>
              <TableCell align="left" style={{ width: "100px" }}>
                TID
              </TableCell>
              <TableCell align="left" className="tablecell">
                MID
              </TableCell>
              <TableCell align="left" className="tablecell">
                RRN
              </TableCell>
              <TableCell align="left" style={{ width: "150px" }}>
                Amount
              </TableCell>
              <TableCell align="left" style={{ width: "100px" }}>
                Stan
              </TableCell>
              <TableCell align="left" className="tablecell">
                Response Code
              </TableCell>

              <TableCell align="left" className="tablecell">
                Transaction Status
              </TableCell>
              <TableCell align="left" className="tablecell">
                Pan
              </TableCell>
              <TableCell align="left" style={{ width: "100px" }}>
                Card Expiry
              </TableCell>
              <TableCell align="left" style={{ width: "100px" }}>
                Host
              </TableCell>
              <TableCell align="left" className="tablecell">
                Merchant
              </TableCell>
              <TableCell align="left" className="tablecell">
                Extras
              </TableCell>
              <TableCell align="left" style={{ width: "100px" }}>
                AuthCode
              </TableCell>
              <TableCell align="left" className="tablecell">
                Issuing Bank
              </TableCell>
              <TableCell align="left" style={{ width: "200px" }}>
                Date/Time
              </TableCell>
              <TableCell align="left" style={{ width: "100px" }}>
                Actions
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={20} align="center">
                  <CircularProgress />
                </TableCell>
              </TableRow>
            ) : transactions.length === 0 ? (
              <TableRow>
                <TableCell colSpan={20} align="center">
                  No data to show
                </TableCell>
              </TableRow>
            ) : (
              filteredTransactions.map((transaction, index) => (
                <TableRow key={transaction.id}>
                  <TableCell align="left">
                    {index + 1 + page * rowsPerPage}
                  </TableCell>
                  <TableCell align="left">
                    {highlightText(transaction.terminal_id, searchTerm)}
                  </TableCell>
                  <TableCell align="left">
                    {highlightText(transaction.merchant_id, searchTerm)}
                  </TableCell>
                  <TableCell align="left">
                    {highlightText(transaction.rrn, searchTerm)}
                  </TableCell>
                  <TableCell align="left">
                    ₦{highlightText(transaction.amount, searchTerm)}
                  </TableCell>
                  <TableCell align="left">
                    {highlightText(transaction.stan, searchTerm)}
                  </TableCell>
                  <TableCell align="left">
                    <CustomButton
                      height={"22px"}
                      text={
                        transaction?.transactionstatus === "PENDING"
                          ? "91"
                          : transaction?.response_code
                      }
                      color={
                        transaction?.response_code === "00"
                          ? "success"
                          : transaction?.response_code === ""
                          ? "secondary"
                          : "error"
                      }
                    />
                  </TableCell>

                  <TableCell align="left">
                    {highlightText(transaction.transactionstatus, searchTerm)}
                  </TableCell>
                  <TableCell align="left">
                    {highlightText(transaction.masked_pan, searchTerm)}
                  </TableCell>
                  <TableCell align="left">
                    {highlightText(
                      transaction.card_expiry || "N/A",
                      searchTerm
                    )}
                  </TableCell>
                  <TableCell align="left">
                    {highlightText(transaction.processor || "N/A", searchTerm)}
                  </TableCell>
                  <TableCell align="left">
                    {highlightText(transaction.merchantname, searchTerm)}
                  </TableCell>
                  <TableCell align="">
                    {highlightText(transaction.extras || "N/A", searchTerm)}
                  </TableCell>

                  <TableCell align="left">
                    {highlightText(transaction.auth_code, searchTerm)}
                  </TableCell>

                  <TableCell align="left">
                    {highlightText(transaction.issuingbank, searchTerm)}
                  </TableCell>
                  <TableCell align="left">
                    {highlightText(transaction.date_trans, searchTerm)}
                  </TableCell>

                  <TableCell align="">
                    <IconButton onClick={() => openViewModal(transaction)}>
                      <VisibilityIcon />
                    </IconButton>
                  </TableCell>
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
        children={<View transactionData={transactionData} />}
      />
    </>
  );
}
