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
  TablePagination,
  CircularProgress,
} from "@mui/material";
import VisibilityIcon from "@mui/icons-material/Visibility";
import DateRangeFilter from "app/components/DateRangeFilter";
import CustomSearchInput from "app/components/SearchInput";
import CustomButton from "app/components/Button";
import CustomModal from "app/components/CustomModal";
import View from "./view";
import { GETTRANSACTION, GETTRANSACTIONREPORT } from "app/auth/Constants";
import apiCall2 from "app/utils/apiCall2";
import {
  showToastError
} from "app/components/Toast/ToastNotification";
import { saveAs } from "file-saver"; // Import the file-saver package

// STYLED COMPONENT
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

export default function TransactionTable() {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(50); // Default to 50 rows per page
  const [openViewTransactions, setOpenViewTransactions] = useState(false);
  const [transactionData, setTransactionData] = useState(null);
  const [transactions, setTransactions] = useState([]);
  const [filteredTransactions, setFilteredTransactions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [dateRange, setDateRange] = useState([null, null]);
  const [totalrecords, setTotalRecords] = useState(0);

 
 


 
  const handleAllFilter = async (per_page, searchQuery, dateRange, page = 0) => {
    
    setLoading(true);
    const instance = apiCall2({ useFormData: false });
    
    try {
        const response = await instance.get(GETTRANSACTION, {
            params: {
              per_page,
                searchQuery,
                startDate: dateRange[0]?.format("YYYY-MM-DD"), // Format dates
                endDate: dateRange[1]?.format("YYYY-MM-DD"),
                page: page + 1, // API might expect a 1-based index for pages
            },
        });

        const sortedTransactions = response.data.data.sort(
            (a, b) => new Date(b.date_trans) - new Date(a.date_trans)
        );

        setTransactions(sortedTransactions);
        setFilteredTransactions(sortedTransactions);
        setTotalRecords(response.data.pageInfo.total)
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
  handleAllFilter(rowsPerPage, term, dateRange, page);
};

const handleDateRangeFilter = (range) => {
  setDateRange(range);
  handleAllFilter(rowsPerPage, searchTerm, range, page);
};
 const openViewModal = (data) => {
    setTransactionData(data);
    setOpenViewTransactions(true);
  };
  const HandleDownloadCSV = async () => {
    const instance = apiCall2({ useFormData: false }); // Use the same instance you used to fetch transactions
    try {
      const response = await instance.get(GETTRANSACTIONREPORT, {
        params: {
          searchQuery: searchTerm,
          startDate: dateRange[0]?.format("YYYY-MM-DD"),
          endDate: dateRange[1]?.format("YYYY-MM-DD"),
        },
        responseType: "blob", // Set responseType to blob to handle binary data (CSV)
      });
  
      const blob = new Blob([response.data], { type: response.headers['content-type'] });
      const url = window.URL.createObjectURL(blob);
      
      // Download the file with a relevant filename
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", `transactions_${new Date().toISOString()}.csv`);
      
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (error) {
      showToastError("Failed to download the CSV file");
    }
  };
  // const generateCSV = (transactions) => {
  //   const headers = [
  //     "Transaction Id",
  //     "Date/Time",
  //     "Mid",
  //     "Tid",
  //     "Merchant Name",
  //     "Pan",
  //     "Amount",
  //     "Transaction Status",
  //     "Response",
  //     "RRN",
  //     "AuthCode",
  //     "Card Expiry",
  //     "Issuing Bank",
  //     "Stan",
  //     "Host",
  //     "Payment Method",
  //   ];

  //   const rows = transactions.map((transaction) => [
  //     transaction.txn_id,
  //     transaction.date_trans,
  //     transaction.merchant_id,
  //     transaction.terminal_id,
  //     transaction.merchantname,
  //     transaction.masked_pan,
  //     transaction.amount,
  //     transaction.transactionstatus,
  //     transaction.response_code,
  //     transaction.rrn,
  //     transaction.auth_code,
  //     transaction.card_expiry,
  //     transaction.issuingbank,
  //     transaction.stan,
  //     transaction.tap,
  //     transaction.paymentmethod,
  //   ]);

  //   const csvContent = [
  //     headers.join(","),
  //     ...rows.map((row) => row.join(",")),
  //   ].join("\n");

  //   const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  //   saveAs(blob, "transactions.csv");
  // };

  return (
    <>
      <Box
        component={"section"}
        sx={{
          paddingBlock: "30px",
          display: "flex",
          gap: "20px",
          alignItems: "center",
          flexWrap: "wrap",
        }}
        width="100%"
      >
        <DateRangeFilter
          maxWidth={"250px"}
          value={dateRange}
          handleChange={handleDateRangeFilter}
        />
        <CustomSearchInput
          maxWidth={"300px"}
          value={searchTerm}
          handleOnChange={(e) => handleSearch(e.target.value)} // Handle search input change
        />
        <CustomButton
          color={"primary"}
          text={"download csv"}
          onClick={HandleDownloadCSV}
        />
      </Box>
      <Box overflow="auto">
        <StyledTable>
          <TableHead>
            <TableRow>
              <TableCell align="left">S/N</TableCell>
              <TableCell align="left">Trans. Id</TableCell>
              <TableCell align="left">Date/Time</TableCell>
              <TableCell align="left">Mid</TableCell>
              <TableCell align="left">Tid</TableCell>
              <TableCell align="left">Merchant</TableCell>
              <TableCell align="left">Pan</TableCell>
              <TableCell align="left">Amount</TableCell>
              <TableCell align="left">Trans. Status</TableCell>
              <TableCell align="left">Response</TableCell>
              <TableCell align="left">RRN</TableCell>
              <TableCell align="left">AuthCode</TableCell>
              <TableCell align="left">Card Expiry</TableCell>
              <TableCell align="left">Issuing Bank</TableCell>
              <TableCell align="left">Stan</TableCell>
              <TableCell align="left">Host</TableCell>
              <TableCell align="left">Payment Met.</TableCell>
              <TableCell align="left"></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={18} align="center">
                  <CircularProgress />
                </TableCell>
              </TableRow>
            ) : transactions.length === 0 ? (
              <TableRow>
                <TableCell colSpan={18} align="center">
                  Record not found
                </TableCell>
              </TableRow>
            ) : (
              filteredTransactions.map((transaction, index) => (
                  <TableRow key={index}>
                    <TableCell align="left">
                      {index + 1 + page * rowsPerPage}
                    </TableCell>
                    <TableCell align="left">
                      {highlightText(transaction.txn_id, searchTerm)}
                    </TableCell>
                    <TableCell align="left">
                      {highlightText(transaction.date_trans, searchTerm)}
                    </TableCell>
                    <TableCell align="left">
                      {highlightText(transaction.merchant_id, searchTerm)}
                    </TableCell>
                    <TableCell align="left">
                      {highlightText(transaction.terminal_id, searchTerm)}
                    </TableCell>
                    <TableCell align="left">
                      {highlightText(transaction.merchantname, searchTerm)}
                    </TableCell>
                    <TableCell align="left">
                      {highlightText(transaction.masked_pan, searchTerm)}
                    </TableCell>
                    <TableCell align="left">
                      {highlightText(transaction.amount, searchTerm)}
                    </TableCell>
                    <TableCell align="left">
                      {highlightText(transaction.transactionstatus, searchTerm)}
                    </TableCell>
                    <TableCell align="center">
                      <CustomButton
                        height={"22px"}
                        text={transaction?.response_code}
                        minWidth="50px"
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
                      {highlightText(transaction.rrn, searchTerm)}
                    </TableCell>
                    <TableCell align="left">
                      {highlightText(transaction.auth_code, searchTerm)}
                    </TableCell>
                    <TableCell align="left">
                      {highlightText(transaction.card_expiry, searchTerm)}
                    </TableCell>
                    <TableCell align="left">
                      {highlightText(transaction.issuingbank, searchTerm)}
                    </TableCell>
                    <TableCell align="left">
                      {highlightText(transaction.stan, searchTerm)}
                    </TableCell>
                    <TableCell align="left">
                      {highlightText(transaction.tap, searchTerm)}
                    </TableCell>
                    <TableCell align="left">
                      {highlightText(transaction.paymentmethod, searchTerm)}
                    </TableCell>
                    <TableCell align="right">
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