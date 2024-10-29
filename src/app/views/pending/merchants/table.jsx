import { useState, useEffect } from "react";
import {
  Box,
  TableRow,
  TableBody,
  TableCell,
  TableHead,
  IconButton,
  TablePagination,
  CircularProgress,
} from "@mui/material";
import dayjs from "dayjs";
import DateRangeFilter from "app/components/DateRangeFilter";
import CustomSearchInput from "app/components/SearchInput";
import CustomButton from "app/components/Button";
import { StyledTable } from "app/views/styles";
import { StyledTableSection1 } from "app/views/styles";
import { GETPENDINGMERCHANTS, MERCHANTSVERIFY } from "app/auth/Constants";
import apiCall2 from "app/utils/apiCall2";
import apiCall from "app/utils/apiCall";
import { showToastError, showToastSuccess } from "app/components/Toast/ToastNotification";
import { saveAs } from "file-saver";


export default function PendingMerchantsTable() {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(50);
  const [PendingMerchants, setPendingMerchants] = useState([])
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [dateRange, setDateRange] = useState([dayjs(), dayjs()]);
  const [filteredPendingMerchants, setFilteredPendingMerchants] = useState([]);

 
  const [totalrecords, setTotalRecords] = useState(0);

  const handleAllFilter = async (per_page, searchQuery, dateRange, page = 0) => {
    setLoading(true);
    const instance = apiCall2({ useFormData: false });

    try {
        const response = await instance.get(GETPENDINGMERCHANTS, {
            params: {
              per_page,
                searchQuery,
                startDate: dateRange[0]?.format("YYYY-MM-DD"), // Format dates
                endDate: dateRange[1]?.format("YYYY-MM-DD"),
                page: page + 1, // API might expect a 1-based index for pages
            },
        });

      const sortedPendingMerchants =response.data.data.sort(
        (a, b) => new Date(b.datecreated) - new Date(a.datecreated)
      );
  
      setPendingMerchants(sortedPendingMerchants);
      setFilteredPendingMerchants(sortedPendingMerchants);
      setTotalRecords(response.data.pageInfo.total)


    } catch (e) {
      const errorMessage = e?.response?.data?.message || "Failed to get PendingMerchants";
      showToastError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  
  
  useEffect(() => {
    handleAllFilter(rowsPerPage, searchTerm, dateRange);
  }, [rowsPerPage, searchTerm, dateRange]);

  const handleSearch = (term) => {
    setSearchTerm(term);
    handleAllFilter(rowsPerPage, term, dateRange);
  };

  const handleDateRangeFilter = (range) => {
    setDateRange(range);
    handleAllFilter(rowsPerPage, searchTerm, range);
  };

  const handleChangePage = (_, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = async (event) => {
    const newRowsPerPage = +event.target.value;
    setRowsPerPage(newRowsPerPage);
    setPage(0);

    // Fetch data with updated rowsPerPage
    handleAllFilter(newRowsPerPage, searchTerm, dateRange);
  };
  const generateCSV = (PendingMerchants) => {
    const headers = [
     "S/N",
      "Id",
      "Name",
      "Key",
    ];

    const rows = PendingMerchants.map((PendingMerchants,index) => [
      index + 1,
      PendingMerchants.id,
      PendingMerchants.name,
      PendingMerchants.component1,
    ]);

    const csvContent = [
      headers.join(","),
      ...rows.map((row) => row.join(",")),
    ].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    saveAs(blob, "PendingMerchants.csv");
  };
 
  const VerifyMerchant = async (merchantId, action, email, username) => {
    const instance = apiCall({ useFormData: false });
  
    try {
      const response = await instance.post(MERCHANTSVERIFY, {
        id: merchantId,
        action: action,
        email: email,
        username: username,
      });
  
      if (response.status === 200 || 201) {
        showToastSuccess("Merchant verified successfully");
        // Reload the merchant list to update the status
        handleAllFilter(rowsPerPage, searchTerm, dateRange);
      }
    } catch (e) {
      const errorMessage = e?.response?.data?.message || "Failed to activate merchant";
      if (e?.response?.status === 400 && e?.response?.data?.validationErrors) {
        const validationErrors = e.response.data.validationErrors;
        const formattedErrors = validationErrors.join(", ");
        const statuses = e?.response?.statusCode
    console.log(validationErrors, statuses)
        showToastError(formattedErrors);
      } else {
        showToastError(errorMessage);
      }
      showToastError(errorMessage);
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
            handleOnChange={(e) => {
              handleSearch(e.target.value);
            }}
          />
          <CustomButton
          color={"primary"}
          text={"download csv"}
          onClick={() => generateCSV(filteredPendingMerchants)}
        />
        </div>
       
      </StyledTableSection1>
      <Box overflow="auto">
        <StyledTable>
          <TableHead>
            <TableRow>
            <TableCell align="left">N</TableCell>
              <TableCell align="left">MerchantID</TableCell>
              <TableCell align="left">Business Name</TableCell>
              <TableCell align="left">Email</TableCell>
              <TableCell align="left">NIN</TableCell>
              <TableCell align="left">BVN</TableCell>
              <TableCell align="left">Status</TableCell>
              <TableCell align="left">Actions</TableCell>

              <TableCell width={"20px"}></TableCell>
              
            </TableRow>
          </TableHead>
          <TableBody>
          {loading ? (
              <TableRow>
              <TableCell colSpan={4} align="center">
                <CircularProgress />
              </TableCell>
            </TableRow>
          ) : PendingMerchants.length === 0 ? (
            <TableRow>
              <TableCell colSpan={8} align="center">
                No data to show
              </TableCell>
            </TableRow>
            ) : (
            filteredPendingMerchants.map((merchant, index) => (
                <TableRow key={index}>
                  <TableCell align="left">{index + 1 + page * rowsPerPage}</TableCell>
                  <TableCell align="left">{merchant.merchantid}</TableCell>
                  <TableCell align="left">{merchant.fullname}</TableCell>
                  <TableCell align="left">{merchant.email}</TableCell>
                  <TableCell align="left">{merchant.businessname}</TableCell>
                  <TableCell align="left">{merchant.nin}</TableCell>
                  <TableCell align="left">{merchant.bvn}</TableCell>
                  <TableCell align="left">{merchant.status}</TableCell>
             
                  <TableCell
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      flexDirection: "row",
                    }}
                    align="right"
                  >
                   
                  </TableCell>
                  <TableCell align="left">
  <IconButton
    onClick={() => {
      // Toggle between 'approved' or 'rejected' based on current status
      const newAction = merchant.status === "approved" ? "rejected" : "approved";
      VerifyMerchant(merchant.id, newAction, merchant.email, merchant.username);
    }}
  >
    {merchant.status === "approved" ? (
      <CustomButton color="error" text="Reject" />
    ) : (
      <CustomButton color="primary" text="Verify" />
    )}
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