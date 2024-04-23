import { useState } from "react";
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
} from "@mui/material";
import VisibilityIcon from "@mui/icons-material/Visibility";
import DateRangeFilter from "app/components/DateRangeFilter";
import CustomSearchInput from "app/components/SearchInput";
import CustomButton from "app/components/Button";
import CustomModal from "app/components/CustomModal";
import View from "./view";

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

const transactions = [
  {
    txnId: "8c488711-cb79-40dc-9c85-d1a36a89b1b2",
    dateTrans: "12/7/2023, 7:27:24 PM",
    merchantId: "2214LA900595014",
    terminalId: "2214W8LE",
    merchantName: "RESTORE HEALTH HOSPITAL",
    maskedPan: "507872******1972",
    amount: "000000",
    transactionSatus: "SUCCESSFUL",
    responseCode: "00",
    rrn: "000287765988",
    authCode: "4,000.00",
    cardExpiry: "2010",
    issuingBank: "PAYCOM",
    stan: "00046",
    tap: "CyberPay",
    paymentMethod: "CARD (Purchase)",
  },
  {
    txnId: "8c488711-cb79-40dc-9c85-d1a36a89b1b2",
    dateTrans: "12/7/2023, 7:27:24 PM",
    merchantId: "2214LA900595014",
    terminalId: "2214W8LE",
    merchantName: "RESTORE HEALTH HOSPITAL",
    maskedPan: "507872******1972",
    amount: "000000",
    transactionSatus: "SUCCESSFUL",
    responseCode: "",
    rrn: "000287765988",
    authCode: "4,000.00",
    cardExpiry: "2010",
    issuingBank: "PAYCOM",
    stan: "00046",
    tap: "CyberPay",
    paymentMethod: "CARD (Purchase)",
  },
  {
    txnId: "8c488711-cb79-40dc-9c85-d1a36a89b1b2",
    dateTrans: "12/7/2023, 7:27:24 PM",
    merchantId: "2214LA900595014",
    terminalId: "2214W8LE",
    merchantName: "RESTORE HEALTH HOSPITAL",
    maskedPan: "507872******1972",
    amount: "000000",
    transactionSatus: "SUCCESSFUL",
    responseCode: "00",
    rrn: "000287765988",
    authCode: "4,000.00",
    cardExpiry: "2010",
    issuingBank: "PAYCOM",
    stan: "00046",
    tap: "CyberPay",
    paymentMethod: "CARD (Purchase)",
  },
  {
    txnId: "8c488711-cb79-40dc-9c85-d1a36a89b1b2",
    dateTrans: "12/7/2023, 7:27:24 PM",
    merchantId: "2214LA900595014",
    terminalId: "2214W8LE",
    merchantName: "RESTORE HEALTH HOSPITAL",
    maskedPan: "507872******1972",
    amount: "000000",
    transactionSatus: "SUCCESSFUL",
    responseCode: "00",
    rrn: "000287765988",
    authCode: "4,000.00",
    cardExpiry: "2010",
    issuingBank: "PAYCOM",
    stan: "00046",
    tap: "CyberPay",
    paymentMethod: "CARD (Purchase)",
  },
  {
    txnId: "8c488711-cb79-40dc-9c85-d1a36a89b1b2",
    dateTrans: "12/7/2023, 7:27:24 PM",
    merchantId: "2214LA900595014",
    terminalId: "2214W8LE",
    merchantName: "RESTORE HEALTH HOSPITAL",
    maskedPan: "507872******1972",
    amount: "000000",
    transactionSatus: "SUCCESSFUL",
    responseCode: "01",
    rrn: "000287765988",
    authCode: "4,000.00",
    cardExpiry: "2010",
    issuingBank: "PAYCOM",
    stan: "00046",
    tap: "CyberPay",
    paymentMethod: "CARD (Purchase)",
  },
];

export default function TransactionTable() {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [openViewTransactions, setOpenViewTransactions] = useState(false);
  const [transactionData, setTransactionData] = useState('')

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
        <CustomButton color={"primary"} text={"download csv"} />
      </Box>
      <Box overflow="auto">
        <StyledTable>
          <TableHead>
            <TableRow>
              <TableCell align="left">Transactio Id</TableCell>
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
            {transactions
              .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
              .map((transaction, index) => (
                <TableRow key={index}>
                  <TableCell align="left">{transaction.txnId}</TableCell>
                  <TableCell align="left">{transaction.dateTrans}</TableCell>
                  <TableCell align="left">{transaction.merchantId}</TableCell>
                  <TableCell align="left">{transaction.terminalId}</TableCell>
                  <TableCell align="left">{transaction.merchantName}</TableCell>
                  <TableCell align="left">{transaction.maskedPan}</TableCell>
                  <TableCell align="left">{transaction.amount}</TableCell>
                  <TableCell align="left">
                    {transaction.transactionSatus}
                  </TableCell>
                  <TableCell align="center">
                    {
                      <CustomButton
                        height={"22px"}
                        text={transaction?.responseCode}
                        minWidth="50px"
                        color={
                          transaction?.responseCode == "00"
                            ? "success"
                            : transaction?.responseCode == ""
                            ? "secondary"
                            : "error"
                        }
                      />
                    }
                  </TableCell>
                  <TableCell align="left">{transaction.rrn}</TableCell>
                  <TableCell align="left">{transaction.authCode}</TableCell>
                  <TableCell align="left">{transaction.cardExpiry}</TableCell>
                  <TableCell align="left">{transaction.issuingBank}</TableCell>
                  <TableCell align="left">{transaction.stan}</TableCell>
                  <TableCell align="left">{transaction.tap}</TableCell>
                  <TableCell align="left">
                    {transaction.paymentMethod}
                  </TableCell>
                  <TableCell align="right">
                    <IconButton onClick={()=> openViewModal(transaction)}>
                      <VisibilityIcon />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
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
