import { useState, useEffect } from "react";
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
import { StyledTable } from "app/views/styles";
import { StyledTableSection1 } from "app/views/styles";
import { GETCOMMS } from "app/auth/Constants";
import apiCall2 from "app/utils/apiCall2";
import { showToastError } from "app/components/Toast/ToastNotification";
import { saveAs } from "file-saver";



export default function PendingBankUsersTable() {
  const [openAddPendingBankUsers, setOpenAddPendingBankUsers] = useState(false);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(50);
  const [PendingBankUsers, setPendingBankUsers] = useState([])
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [dateRange, setDateRange] = useState([null, null]);
  const [filteredPendingBankUsers, setFilteredPendingBankUsers] = useState([]);

  const getPendingBankUsers = async () => {
    setLoading(true); // Start loading
    const instance = apiCall2({ useFormData: false });
    try {
      const response = await instance.get(GETCOMMS);
      const sortedPendingBankUsers = response.data.data.sort(
        (a, b) => new Date(b.datecreated) - new Date(a.datecreated)
      );
      setPendingBankUsers(sortedPendingBankUsers);
      setFilteredPendingBankUsers(sortedPendingBankUsers);

    } catch (e) {
      const errorMessage = e?.response?.data?.message || "Failed to get all PendingBankUserss";
      showToastError(errorMessage);
    } finally {
      setLoading(false); // End loading
    }
  };
  useEffect(() => {
    getPendingBankUsers();
  }, []);

  const [totalrecords, setTotalRecords] = useState(0);

 


 
  const handleAllFilter = async (per_page, searchQuery, dateRange, page = 0) => {
    setLoading(true);
    const instance = apiCall2({ useFormData: false });

    try {
        const response = await instance.get(GETCOMMS, {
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
 

 
 
  return (
    <>
      <StyledTableSection1>
        <div>
            <DateRangeFilter
              maxWidth={"250px"}
              value={dateRange}
              onChange={handleDateRangeFilter}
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
        <CustomButton
          color={"primary"}
          text={"ADD PendingBankUsers"}
          onClick={() => setOpenAddPendingBankUsers(true)}
        />
      </StyledTableSection1>
      <Box overflow="auto">
        <StyledTable>
          <TableHead>
            <TableRow>
            <TableCell align="left">S/N</TableCell>
              <TableCell align="left">Comms. Type</TableCell>
              <TableCell align="left">Name</TableCell>
              <TableCell align="left">UserName</TableCell>
              <TableCell align="left">Gateway</TableCell>
              <TableCell align="left">IP</TableCell>
              <TableCell align="left">Port</TableCell>
              <TableCell align="left">IP Mode</TableCell>
              <TableCell align="left">APN</TableCell>
              <TableCell align="left">Remarks</TableCell>
              <TableCell align="left">Created at</TableCell>
              <TableCell align="left">Added by</TableCell>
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
              <TableCell colSpan={4} align="center">
                No data to show
              </TableCell>
            </TableRow>
            ) : (
            filteredPendingBankUsers.map((Communication, index) => (
                <TableRow key={index}>
                  <TableCell align="left">{index + 1 + page * rowsPerPage}</TableCell>
                  <TableCell align="left">{Communication.commstype}</TableCell>
                  <TableCell align="left">{Communication.name}</TableCell>
                  <TableCell align="left">{Communication.username}</TableCell>
                  <TableCell align="left">{Communication.gateway}</TableCell>
                  <TableCell align="left">{Communication.ip}</TableCell>
                  <TableCell align="left">{Communication.port}</TableCell>
                  <TableCell align="left">{Communication.ipmode}</TableCell>
              <TableCell align="left">{Communication.apn}</TableCell>
              <TableCell align="left">{Communication.remarks}</TableCell>
              <TableCell align="left">{Communication.datecreated}</TableCell>
              <TableCell align="left">{Communication.addedby}</TableCell>
             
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