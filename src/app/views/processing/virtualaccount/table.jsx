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
  TablePagination,
  CircularProgress,
} from "@mui/material";
import VisibilityIcon from "@mui/icons-material/Visibility";
import DateRangeFilter from "app/components/DateRangeFilter";
import CustomSearchInput from "app/components/SearchInput";
import CustomButton from "app/components/Button";
import CustomModal from "app/components/CustomModal";
import View from "./view";
import { GETVIRTUALACCOUNT } from "app/auth/Constants";
import dayjs from "dayjs";
import apiCall2 from "app/utils/apiCall2";
import { showToastError } from "app/components/Toast/ToastNotification";
import { saveAs } from "file-saver"; // Import the file-saver package
// STYLED COMPONENT
import AddVirtualAccount from "./AddVirtualAccount.jsx";
import { StyledButtonWrapper, StyledTableSection1 } from "app/views/styles";
import { useCallback } from "react";
import { debounceTimer } from "app/utils/utils";
import { debounce } from "lodash";
const StyledTable = styled(Table)(() => ({
  whiteSpace: "pre",
  minWidth: "1500px",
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

export default function VirtualAccountTable() {
  const [page, setPage] = useState(0);
  const [openVirtualAccount, setOpenVirtualAccount] = useState(false);
  const [selectedAccount, setSelectedAccount] = useState(null); // Use null instead of false for clarity
  const [openEditAccount, setOpenEditAccount] = useState(false);
  const [rowsPerPage, setRowsPerPage] = useState(50); // Default to 50 rows per page
  const [openViewVirtualAccounts, setOpenViewVirtualAccounts] = useState(false);
  const [VirtualAccounts, setVirtualAccounts] = useState([]);
  const [filteredVirtualAccounts, setFilteredVirtualAccounts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [dateRange, setDateRange] = useState([dayjs(), dayjs()]);
  const [totalrecords, setTotalRecords] = useState(0);

  const handleAllFilter = async (
    per_page,
    searchQuery,
    dateRange,
    page = 0
  ) => {
    setLoading(true);
    const instance = apiCall2({ useFormData: false });

    try {
      const response = await instance.get(GETVIRTUALACCOUNT, {
        params: {
          per_page,
          searchQuery,
          startDate: dateRange[0]?.format("YYYY-MM-DD"), // Format dates
          endDate: dateRange[1]?.format("YYYY-MM-DD"),
          page: page + 1, // API might expect a 1-based index for pages
        },
      });

      const sortedVirtualAccounts = response.data.data.sort(
        (a, b) => new Date(b.date_trans) - new Date(a.date_trans)
      );

      setVirtualAccounts(sortedVirtualAccounts);
      setFilteredVirtualAccounts(sortedVirtualAccounts);
      setTotalRecords(response.data.pageInfo.total);
    } catch (e) {
      const errorMessage =
        e?.response?.data?.message || "Failed to get VirtualAccounts";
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

  const handleGetAllVirtualAccount = () => {
    handleAllFilter(rowsPerPage, searchTerm, dateRange);
  };

  const handleDateRangeFilter = (range) => {
    setDateRange(range);
    handleAllFilter(rowsPerPage, searchTerm, range, page);
  };

  const generateCSV = (VirtualAccounts) => {
    const headers = [
      "VirtualAccount Id",
      "Date/Time",
      "Mid",
      "Tid",
      "Merchant Name",
      "Pan",
      "Amount",
      "VirtualAccount Status",
      "Response",
      "RRN",
      "AuthCode",
      "Card Expiry",
      "Issuing Bank",
      "Stan",
      "Host",
      "Payment Method",
    ];

    const rows = VirtualAccounts.map((VirtualAccount) => [
      VirtualAccount.txn_id,
      VirtualAccount.date_trans,
      VirtualAccount.merchant_id,
      VirtualAccount.terminal_id,
      VirtualAccount.merchantname,
      VirtualAccount.masked_pan,
      VirtualAccount.amount,
      VirtualAccount.VirtualAccountstatus,
      VirtualAccount.response_code,
      VirtualAccount.rrn,
      VirtualAccount.auth_code,
      VirtualAccount.card_expiry,
      VirtualAccount.issuingbank,
      VirtualAccount.stan,
      VirtualAccount.tap,
      VirtualAccount.paymentmethod,
    ]);

    const csvContent = [
      headers.join(","),
      ...rows.map((row) => row.join(",")),
    ].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    saveAs(blob, "VirtualAccounts.csv");
  };

  const handleCloseModal = () => {
    setOpenVirtualAccount(false);
    setOpenEditAccount(false);
    setOpenViewVirtualAccounts(false); // Ensure each modal is reset to false
    setSelectedAccount(null); // Reset selected account when modals close
  };

  const openViewModal = (data) => {
    setSelectedAccount(data); // Set the specific virtual account to view
    setOpenViewVirtualAccounts(true);
  };

  const handleEditTerminal = (data) => {
    setSelectedAccount(data); // Set the account data for editing
    setOpenEditAccount(true);
  };
  return (
    <>
      <StyledTableSection1>
        {/* <DateRangeFilter
          maxWidth={"250px"}
          value={dateRange}
          handleChange={handleDateRangeFilter}
        /> */}
        <CustomSearchInput
          value={searchTerm}
          handleOnChange={(e) => debouncedSearch(e.target.value)} // Handle search input change
        />
        <StyledButtonWrapper>
          {/* <CustomButton
          color={"primary"}
          text={"download csv"}
          onClick={() => generateCSV(filteredVirtualAccounts)}
        /> */}
          <CustomButton
            color={"primary"}
            text={"ADD Virtual Account"}
            onClick={() => setOpenVirtualAccount(true)}
          />
        </StyledButtonWrapper>
      </StyledTableSection1>
      <Box overflow="auto">
        <StyledTable>
          <TableHead>
            <TableRow>
              <TableCell align="left" className="tablecellIndex">
                N
              </TableCell>
              <TableCell align="left" className="tablecell">
                Merchant Name
              </TableCell>
              <TableCell align="left" className="tablecell">
                Terminal ID
              </TableCell>
              <TableCell align="left" className="tablecell">
                Merchant Id
              </TableCell>
              <TableCell align="left" className="tablecell">
                Account
              </TableCell>

              <TableCell align="left" className="tablecell">
                Account Name
              </TableCell>
              <TableCell align="left" className="tablecell">
                Bank Transfer Client
              </TableCell>
              <TableCell align="left" className="tablecell">
                Bank Name
              </TableCell>
              <TableCell align="left" className="tablecell">
                Account Type
              </TableCell>

              <TableCell align="left" className="tablecell">
                Collection Account
              </TableCell>
              <TableCell align="left" className="tablecell">
                Date Created
              </TableCell>

              <TableCell align="left" className="tablecell"></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={8} align="center">
                  <CircularProgress />
                </TableCell>
              </TableRow>
            ) : VirtualAccounts.length === 0 ? (
              <TableRow>
                <TableCell colSpan={8} align="center">
                  No data to show
                </TableCell>
              </TableRow>
            ) : (
              filteredVirtualAccounts.map((VirtualAccount, index) => (
                <TableRow key={VirtualAccount.id}>
                  <TableCell align="left">
                    {index + 1 + page * rowsPerPage}
                  </TableCell>
                  <TableCell align="left">
                    {highlightText(VirtualAccount.merchant_name, searchTerm)}
                  </TableCell>
                  <TableCell align="left">
                    {highlightText(VirtualAccount.tid, searchTerm)}
                  </TableCell>
                  <TableCell align="left">
                    {highlightText(VirtualAccount.merchantid, searchTerm)}
                  </TableCell>
                  <TableCell align="left">
                    {highlightText(VirtualAccount.account, searchTerm)}
                  </TableCell>

                  <TableCell align="left">
                    {highlightText(VirtualAccount.account_name, searchTerm)}
                  </TableCell>
                  <TableCell align="left">
                    {highlightText(
                      VirtualAccount.bank_transfer_client,
                      searchTerm
                    )}
                  </TableCell>
                  <TableCell align="left">
                    {highlightText(VirtualAccount.bank_name, searchTerm)}
                  </TableCell>
                  <TableCell align="left">
                    {highlightText(VirtualAccount.account_type, searchTerm)}
                  </TableCell>

                  <TableCell align="left">
                    {highlightText(
                      VirtualAccount.collection_account,
                      searchTerm
                    )}
                  </TableCell>
                  <TableCell align="left">
                    {highlightText(VirtualAccount.created_at, searchTerm)}
                  </TableCell>

                  <TableCell align="right">
                    <IconButton onClick={() => openViewModal(VirtualAccount)}>
                      <VisibilityIcon />
                    </IconButton>
                    <IconButton
                      onClick={() => handleEditTerminal(VirtualAccount)}
                    >
                      <Icon color="primary" fontSize="medium">
                        {"edit"}
                      </Icon>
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
        isModalOpen={openViewVirtualAccounts}
        onCancel={handleCloseModal}
      >
        <View virtualAccountData={selectedAccount} />
      </CustomModal>

      <CustomModal
        isModalOpen={openVirtualAccount}
        onCancel={handleCloseModal} // Ensure onCancel closes the modal
      >
        <AddVirtualAccount
          onClose={handleCloseModal}
          handleGetAllVirtualAccount={handleGetAllVirtualAccount}
        />
      </CustomModal>

      <CustomModal
        isModalOpen={openEditAccount}
        onCancel={handleCloseModal} // Ensure onCancel closes the modal
      >
        <AddVirtualAccount
          editable={true}
          VirtualData={selectedAccount}
          onClose={handleCloseModal}
          handleGetAllVirtualAccount={handleGetAllVirtualAccount}
        />
      </CustomModal>
    </>
  );
}
