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
import { GETTRANSACTION } from "app/auth/Constants";
import apiCall2 from "app/utils/apiCall2";
import { showToastError, showToastSuccess } from "app/components/Toast/ToastNotification";
import { saveAs } from 'file-saver'; // Import the file-saver package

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



export default function TransactionTable() {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [openViewTransactions, setOpenViewTransactions] = useState(false);
  const [transactionData, setTransactionData] = useState('')
  const [transactions, setTransactions] = useState([])
  const [loading, setLoading] = useState(false)

  const getTransactions = async () => {
    setLoading(true); // Start loading
    const instance = apiCall2({ useFormData: false });
    try {
      const response = await instance.get(GETTRANSACTION);
      setTransactions(response.data.data);
      console.log(response.data)
    } catch (e) {
      const errorMessage = e?.response?.data?.message || "Failed to get all hosts";
      showToastError(errorMessage);
    } finally {
      setLoading(false); // End loading
    }
  };
  useEffect(() => {
    getTransactions();
  }, []);
  const handleChangePage = (_, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(+event.target.value);
    setPage(0);
  };
  const openViewModal =  (data) => {

      setTransactionData(data);
      setOpenViewTransactions(true);
  }

  const generateCSV = (transactions) => {
    const headers = [
      "Transaction Id",
      "Date/Time",
      "Mid",
      "Tid",
      "Merchant Name",
      "Pan",
      "Amount",
      "Transaction Status",
      "Response",
      "RRN",
      "AuthCode",
      "Card Expiry",
      "Issuing Bank",
      "Stan",
      "Host",
      "Payment Method"
    ];

    const rows = transactions.map(transaction => [
      transaction.txn_id,
      transaction.date_trans,
      transaction.merchant_id,
      transaction.terminal_id,
      transaction.merchantname,
      transaction.masked_pan,
      transaction.amount,
      transaction.transactionstatus,
      transaction.response_code,
      transaction.rrn,
      transaction.auth_code,
      transaction.card_expiry,
      transaction.issuingbank,
      transaction.stan,
      transaction.tap,
      transaction.paymentmethod
    ]);

    const csvContent = [
      headers.join(","),
      ...rows.map(row => row.join(","))
    ].join("\n");

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    saveAs(blob, 'transactions.csv');
  };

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
        <DateRangeFilter maxWidth={"250px"} />
        <CustomSearchInput
          maxWidth={"300px"}
          handleOnChange={(e) => {
            console.log(e.target.value);
          }}
        />
        <CustomButton color={"primary"} text={"download csv"} onClick={() => generateCSV(transactions)} />
      </Box>
      <Box overflow="auto">
        <StyledTable>
          <TableHead>
            <TableRow>
            <TableCell align="left">S/N</TableCell>
              <TableCell align="left">Transaction Id</TableCell>
              <TableCell align="left">Date/Time</TableCell>
              <TableCell align="left">Mid</TableCell>
              <TableCell align="left">Tid</TableCell>
              <TableCell align="left">Merchant Name</TableCell>
              <TableCell align="left">Pan</TableCell>
              <TableCell align="left">Amount</TableCell>
              <TableCell align="left">Transaction Status</TableCell>
              <TableCell align="left">Response</TableCell>
              <TableCell align="left">RRN</TableCell>
              <TableCell align="left">AuthCode</TableCell>
              <TableCell align="left">Card Expiry</TableCell>
              <TableCell align="left">Issuing Bank</TableCell>
              <TableCell align="left">Stan</TableCell>
              <TableCell align="left">Host</TableCell>
              <TableCell align="left">Payment Method</TableCell>
              <TableCell align="left"></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
          {loading ? (
              <TableRow>
                <TableCell colSpan={4} align="center">
                  <CircularProgress />
                </TableCell>
              </TableRow>
            ) : (
            transactions
              .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
              .map((transaction, index) => (
                <TableRow key={index}>
                  <TableCell align="left">{index +1}</TableCell>
                  <TableCell align="left">{transaction.txn_id}</TableCell>
                  <TableCell align="left">{transaction.date_trans}</TableCell>
                  <TableCell align="left">{transaction.merchant_id}</TableCell>
                  <TableCell align="left">{transaction.terminal_id}</TableCell>
                  <TableCell align="left">{transaction.merchantname}</TableCell>
                  <TableCell align="left">{transaction.masked_pan}</TableCell>
                  <TableCell align="left">{transaction.amount}</TableCell>
                  <TableCell align="left">
                    {transaction.transactionstatus}
                  </TableCell>
                  <TableCell align="center">
                    {
                      <CustomButton
                        height={"22px"}
                        text={transaction?.response_code}
                        minWidth="50px"
                        color={
                          transaction?.response_code == "00"
                            ? "success"
                            : transaction?.response_code == ""
                            ? "secondary"
                            : "error"
                        }
                      />
                    }
                  </TableCell>
                  <TableCell align="left">{transaction.rrn}</TableCell>
                  <TableCell align="left">{transaction.auth_code}</TableCell>
                  <TableCell align="left">{transaction.card_expiry}</TableCell>
                  <TableCell align="left">{transaction.issuingbank}</TableCell>
                  <TableCell align="left">{transaction.stan}</TableCell>
                  <TableCell align="left">{transaction.tap}</TableCell>
                  <TableCell align="left">
                    {transaction.paymentmethod}
                  </TableCell>
                  <TableCell align="right">
                    <IconButton onClick={()=> openViewModal(transaction)}>
                      <VisibilityIcon />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))
            ) 
            }
          </TableBody>
        </StyledTable>

        <TablePagination
          sx={{ px: 2 }}
          page={page}
          component="div"
          rowsPerPage={rowsPerPage}
          count={transactions.length}
          onPageChange={handleChangePage}
          rowsPerPageOptions={[5, 10, 25]}
          onRowsPerPageChange={handleChangeRowsPerPage}
          nextIconButtonProps={{ "aria-label": "Next Page" }}
          backIconButtonProps={{ "aria-label": "Previous Page" }}
        />
      </Box>

      <CustomModal
        isModalOpen={openViewTransactions}
        onCancel={() => setOpenViewTransactions(false)}
        children={
          <>
            <View transactionData = {transactionData}/>
          </>
        }
      />
    </>
  );
}
