import { useState,useEffect } from "react";
import {
  Box,
  TableRow,
  TableBody,
  TableCell,
  TableHead,
  TablePagination,
  CircularProgress,
} from "@mui/material";
import DateRangeFilter from "app/components/DateRangeFilter";
import CustomSearchInput from "app/components/SearchInput";
import CustomButton from "app/components/Button";
import { StyledTable, StyledTableSection1 } from "app/views/styles";
import apiCallForMerchant2 from "app/utils/merchantapicall2";
import { GETMERCHANTBANKTRANSFER, GETMERCHANTBANKTRANSFERREPORT} from "app/auth/Constants";
import { showToastError} from "app/components/Toast/ToastNotification";

// STYLED COMPONENT
// const StyledTable = styled(Table)(() => ({
//   whiteSpace: "pre",
//   minWidth: "",
//   tableLayout: 'auto',
//   "& thead": {
//     "& tr": {
//       "& th": {
//         paddingLeft: 0,
//         paddingRight: 0,
//         fontSize: "14px",
//         wordBreak: "normal",
//       },
//     },
//   },
//   "& tbody": {
//     "& tr": {
//       "& td": {
//         paddingLeft: 0,
//         textTransform: "capitalize",
//         // whiteSpace: "nowrap",
//         // overflow: "hidden",
//         // textOverflow: "ellipsis",
//       },
//     },
//   },
// }));



export default function RecieptTable() {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(50);
 
  const [BankTransfer, setBankTransfer] = useState([])
  const [loading, setLoading] = useState(false)
 
  const [filteredBankTransfer, setFilteredBankTransfer] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [dateRange, setDateRange] = useState([null, null]);
  const [totalrecords, setTotalRecords] = useState(0);



 
  
  const handleAllFilter = async (per_page, searchQuery, dateRange, page = 0) => {
    setLoading(true);
    const instance = apiCallForMerchant2({ useFormData: false });

    try {
        const response = await instance.get(GETMERCHANTBANKTRANSFER, {
            params: {
              per_page,
                searchQuery,
                startDate: dateRange[0]?.format("YYYY-MM-DD"), // Format dates
                endDate: dateRange[1]?.format("YYYY-MM-DD"),
                page: page + 1, // API might expect a 1-based index for pages
            },
        });

        const sortedBankTransfer = response.data.data.sort(
            (a, b) => new Date(b.date_trans) - new Date(a.date_trans)
        );

        setBankTransfer(sortedBankTransfer);
        setFilteredBankTransfer(sortedBankTransfer);
        setTotalRecords(response.data.pageInfo.total)
    } catch (e) {
        const errorMessage =
            e?.response?.data?.message || "Failed to get Bank Transfers";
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

const handleDateRangeFilter = (range) => {
  setDateRange(range);
  handleAllFilter(rowsPerPage, searchTerm, range, page);
};
  
const HandleDownloadCSV = async () => {
  const instance = apiCallForMerchant2({ useFormData: false }); // Use the same instance you used to fetch transactions
  try {
    const response = await instance.get(GETMERCHANTBANKTRANSFERREPORT, {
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
    link.setAttribute("download", `bankTransfer_${new Date().toISOString()}.csv`);
    
    document.body.appendChild(link);
    link.click();
    link.remove();
  } catch (error) {
    showToastError("Failed to download the CSV file");
  }
};

  return (
    <>
      <StyledTableSection1>
        <div>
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
          <CustomButton color={"primary"} text={"download csv"} onClick={HandleDownloadCSV}/>
        </div>

      </StyledTableSection1>
      <Box overflow="auto">
        <StyledTable style={{width: '1400px'}}>
          <TableHead>
            <TableRow>
            <TableCell align="left">N</TableCell>
              <TableCell align="left">Id</TableCell>
              <TableCell align="left">Merchant Name</TableCell>
              <TableCell align="left">Amount</TableCell>
              <TableCell align="left">Account</TableCell>
              <TableCell align="left">Bank MerchantId</TableCell>
              <TableCell align="left">Transfer Client</TableCell>
              <TableCell align="left">Payer Acc.Name</TableCell>
              <TableCell align="left">Details</TableCell>
              <TableCell align="left">Reference</TableCell>
              <TableCell align="left">Created Date</TableCell>
              <TableCell align="left">Created Time</TableCell>
              <TableCell align="left">Paid Date</TableCell>
              <TableCell align="left">Paid Time</TableCell>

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
              ):
            (filteredBankTransfer.map((receipt, index) => (
                <TableRow key={index}>                  <TableCell align="left">{index + 1}</TableCell>
                  <TableCell align="left">{receipt.id}</TableCell>
                  <TableCell align="left">
                    {receipt.merchant_name}
                  </TableCell>
                  <TableCell align="left">{receipt.amount}</TableCell>
                  <TableCell align="left">{receipt.account}</TableCell> 
                  <TableCell align="left">{receipt.bank_merchant_id}</TableCell>
                  <TableCell align="left">{receipt.bank_transfer_client}</TableCell>
                  <TableCell align="left">{receipt.payer_account_name}</TableCell>
                  <TableCell align="left">{receipt.details}</TableCell>
                  <TableCell align="left">{receipt.reference}</TableCell>
                  <TableCell align="left">{receipt.created_at.slice(0,10)}</TableCell>
                  <TableCell align="left">{receipt.created_at.slice(11,19)}</TableCell>
                  <TableCell align="left">{receipt.paid_at.slice(0,10)}</TableCell>
                  <TableCell align="left">{receipt.paid_at.slice(11,19)}</TableCell>
                  <TableCell
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      flexDirection: "row",
                    }}
                    align="right"
                  >
                    {/* <IconButton>
                      <VisibilityIcon />
                    </IconButton> */}
                 
                  </TableCell>
                </TableRow>
              )))}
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

     
    </>
  );
}
