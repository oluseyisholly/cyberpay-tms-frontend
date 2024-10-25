import { useState, useEffect } from "react";
import {
  Box,
  TableRow,
  TableBody,
  TableCell,
  TableHead,
  TablePagination,
  CircularProgress,
  IconButton
} from "@mui/material";
import dayjs from "dayjs";
import DateRangeFilter from "app/components/DateRangeFilter";
import CustomSearchInput from "app/components/SearchInput";
import CustomButton from "app/components/Button";
import { StyledTable } from "app/views/styles";
import { StyledTableSection1 } from "app/views/styles";
import { GETPENDINGUSERS, BANKUSERSVERIFY } from "app/auth/Constants";
import apiCall from "app/utils/apiCall";
import apiCall2 from "app/utils/apiCall2";
import { showToastError,showToastSuccess } from "app/components/Toast/ToastNotification";
import { saveAs } from "file-saver";



export default function PendingBankUsersTable() {
  const [openAddPendingBankUsers, setOpenAddPendingBankUsers] = useState(false);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(50);
  const [PendingBankUsers, setPendingBankUsers] = useState([])
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [dateRange, setDateRange] = useState([dayjs(), dayjs()]);
  const [filteredPendingBankUsers, setFilteredPendingBankUsers] = useState([]);



  const [totalrecords, setTotalRecords] = useState(0);

 


 
  const handleAllFilter = async (per_page, searchQuery, dateRange, page = 0) => {
    setLoading(true);
    const instance = apiCall2({ useFormData: false });

    try {
        const response = await instance.get(GETPENDINGUSERS, {
            params: {
              per_page,
                searchQuery,
                startDate: dateRange[0]?.format("YYYY-MM-DD"), // Format dates
                endDate: dateRange[1]?.format("YYYY-MM-DD"),
                page: page + 1, // API might expect a 1-based index for pages
            },
        });

      const sortedPendingBankUsers =response.data.data.sort(
        (a, b) => new Date(b.datecreated) - new Date(a.datecreated)
      );
  
      setPendingBankUsers(sortedPendingBankUsers);
      setFilteredPendingBankUsers(sortedPendingBankUsers);
      setTotalRecords(response.data.pageInfo.total)


    } catch (e) {
      const errorMessage = e?.response?.data?.message || "Failed to get PendingBankUsers";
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
  const generateCSV = (PendingBankUsers) => {
    const headers = [
     "S/N",
      "Id",
      "Name",
      "Key",
    ];

    const rows = PendingBankUsers.map((PendingBankUsers,index) => [
      index + 1,
      PendingBankUsers.id,
      PendingBankUsers.name,
      PendingBankUsers.component1,
    ]);

    const csvContent = [
      headers.join(","),
      ...rows.map((row) => row.join(",")),
    ].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    saveAs(blob, "PendingBankUsers.csv");
  };
  
  const VerifyBankUser = async ( email, username) => {
    const instance = apiCall({ useFormData: false });
  
    try {
      const response = await instance.post(BANKUSERSVERIFY, {
        email: email,
        username: username,
      });
  
      if (response.status === 200 || 201) {
        showToastSuccess("User verified successfully");
        // Reload the merchant list to update the status
        handleAllFilter(rowsPerPage, searchTerm, dateRange);
      }
    } catch (e) {
      const errorMessage = e?.response?.data?.message || "Failed to activate merchant";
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
          onClick={() => generateCSV(filteredPendingBankUsers)}
        />
        </div>
        {/* <CustomButton
          color={"primary"}
          text={"ADD PendingBankUsers"}
          onClick={() => setOpenAddPendingBankUsers(true)}
        /> */}
      </StyledTableSection1>
      <Box overflow="auto">
        <StyledTable>
          <TableHead>
            <TableRow>
            
            <TableCell align="left">N</TableCell>
              <TableCell align="left">UserName</TableCell>
              <TableCell align="left">FullName</TableCell>
              <TableCell align="left">Role</TableCell>
              <TableCell align="left">BankName</TableCell>
              <TableCell align="left">Usertype</TableCell>
              <TableCell align="left">Email</TableCell>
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
          ) : PendingBankUsers.length === 0 ? (
            <TableRow>
              <TableCell colSpan={8} align="center">
                No data to show
              </TableCell>
            </TableRow>
            ) : (
            filteredPendingBankUsers.map((user, index) => (
                <TableRow key={index}>
                  <TableCell align="left">{index + 1 + page * rowsPerPage}</TableCell>
                  <TableCell align="left">{user.username}</TableCell>
                  <TableCell align="left">{user.fullname}</TableCell>
                  <TableCell align="left">{user.role}</TableCell>
                  <TableCell align="left">{user.bankname}</TableCell>
                  <TableCell align="left">{user.usertype}</TableCell>
              <TableCell align="left">{user.email}</TableCell>
              <TableCell align="left">
                  <IconButton
                    onClick={() =>
                      VerifyBankUser( user.email, user.username)
                    }
                  >
                    {user.status === "approved" ? (
                      <CustomButton color="error" text="Reject" />
                    ) : (
                      <CustomButton color="primary" text="Verify" />
                    )}
                  </IconButton>
                  </TableCell>
             
                  <TableCell
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      flexDirection: "row",
                    }}
                    align="right"
                  >
                   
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