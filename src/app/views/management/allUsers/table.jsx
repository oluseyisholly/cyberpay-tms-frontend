import { useState, useEffect } from "react";
import {
  Box,
  TableRow,
  TableBody,
  TableCell,
  TableHead,
  IconButton,
  TablePagination,
  Icon,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  CircularProgress,
  Button
} from "@mui/material";
import DateRangeFilter from "app/components/DateRangeFilter";
import CustomSearchInput from "app/components/SearchInput";
import CustomButton from "app/components/Button";
import { StyledTable } from "app/views/styles";
import apiCall2 from "app/utils/apiCall2";
import apiCall from "app/utils/apiCall";
import { GETUSERS, DELETEUSER } from "app/auth/Constants";
import { showToastError, showToastSuccess } from "app/components/Toast/ToastNotification";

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



export default function AllUsersTable() {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(50);
  const [searchTerm, setSearchTerm] = useState("");
  const [dateRange, setDateRange] = useState([null, null]);
  const [loading, setLoading] = useState(false)
  const [users, setUsers] = useState([])
  const [filteredUsers, setFilteredUsers] = useState([])
  const [usersToDelete, setUsersToDelete] = useState(null)
  const [openConfirmDelete, setOpenConfirmDelete] = useState(false)
  const getUsers = async () => {
    setLoading(true); // Start loading
    const instance = apiCall2({ useFormData: false });
    try {
      const response = await instance.get(GETUSERS);
      setUsers(response.data.data);
    } catch (e) {
      const errorMessage =
        e?.response?.data?.message || "Failed to get all Users";
      showToastError(errorMessage);
    } finally {
      setLoading(false); // End loading
    }
  };
  useEffect(() => {
    getUsers();
  }, []);
  const handleAllFilter = async (per_page, searchQuery, dateRange) => {
    setLoading(true);
    const instance = apiCall2({ useFormData: false });

    try {
      const response = await instance.get(GETUSERS, {
        params: {
          per_page,
          searchQuery,
          startDate: dateRange[0]?.format("YYYY-MM-DD"), // Format dates
          endDate: dateRange[1]?.format("YYYY-MM-DD"),
        },
      });

      const sortedUsers = response.data.data.sort(
        (a, b) => new Date(b.date_trans) - new Date(a.date_trans)
      );

      setUsers(sortedUsers);
      setFilteredUsers(sortedUsers);
    } catch (e) {
      const errorMessage =
        e?.response?.data?.message || "Failed to get all users";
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
  const handleDeleteClick = (hostId) => {
    setUsersToDelete(hostId);
    setOpenConfirmDelete(true);
  };
  const handleConfirmDelete = async () => {
    const instance = apiCall({ useFormData: false });
    try {
      await instance.delete(`${DELETEUSER}${usersToDelete}`);
      showToastSuccess("Host deleted successfully");
      getUsers(); // Refresh data after deletion
    } catch (e) {
      const errorMessage = e?.response?.data?.message || "Failed to delete Userss";
      showToastError(errorMessage);
    } finally {
      setOpenConfirmDelete(false);
      setUsersToDelete(null);
    }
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
        <CustomButton color={"primary"} text={"download csv"} />
      </Box>
      <Box overflow="auto">
        <StyledTable>
          <TableHead>
            <TableRow>
            <TableCell align="left">S/N</TableCell>
            <TableCell align="left">Id</TableCell>
              <TableCell align="left">User Name</TableCell>
              <TableCell align="left">Full Name</TableCell>
              <TableCell align="left">Email</TableCell>
              <TableCell align="left">Role </TableCell>
              <TableCell align="left">User Type </TableCell>
              <TableCell align="left">Bank</TableCell>
              <TableCell align="left">Date Created</TableCell>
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
            ) : users.length === 0 ? (
              <TableRow>
                <TableCell colSpan={4} align="center">
                  No data to show
                </TableCell>
              </TableRow>
              ):
            (users.map((user, index) => (
                <TableRow key={index}>
                  <TableCell align="left">{index+ 1}</TableCell>
                  <TableCell align="left">{user.id}</TableCell>
                  <TableCell align="left">{user.username}</TableCell>
                  <TableCell align="left">{user.fullname}</TableCell>
                  <TableCell align="left">{user.email}</TableCell>
                  <TableCell align="left">{user.role}</TableCell>
                  <TableCell align="left">{user.usertype}</TableCell>
                  <TableCell align="left">{user.bankname}</TableCell>
                  <TableCell align="left">{user.datecreated}</TableCell>
                  <TableCell
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      flexDirection: "row",
                    }}
                    align="right"
                  >
                    
                    <IconButton onClick={() => handleDeleteClick(user.id)}>
                      <Icon color="red" fontSize="medium">
                        {"delete"}
                      </Icon>
                    </IconButton>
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
          count={users.length}
          onPageChange={handleChangePage}
          rowsPerPageOptions={[25, 50, 100]}
          onRowsPerPageChange={handleChangeRowsPerPage}
          nextIconButtonProps={{ "aria-label": "Next Page" }}
          backIconButtonProps={{ "aria-label": "Previous Page" }}
        />
      </Box>
      <Dialog
        open={openConfirmDelete}
        onClose={() => setOpenConfirmDelete(false)}
        aria-labelledby="confirm-delete-dialog"
      >
        <DialogTitle id="confirm-delete-dialog">Confirm Delete</DialogTitle>
        <DialogContent>
          Are you sure you want to delete this host?
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenConfirmDelete(false)} color="primary">
            Cancel
          </Button>
          <Button onClick={handleConfirmDelete} color="error">
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
