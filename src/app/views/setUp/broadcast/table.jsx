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
  Button,
} from "@mui/material";
import dayjs from "dayjs";
import DateRangeFilter from "app/components/DateRangeFilter";
import CustomSearchInput from "app/components/SearchInput";
import CustomButton from "app/components/Button";
import CustomModal from "app/components/CustomModal";
import { StyledTable } from "app/views/styles";
import apiCall2 from "app/utils/apiCall2";
import apiCall from "app/utils/apiCall";
import { GETBROADCAST, DELETEBROADCAST } from "app/auth/Constants";
import {
  showToastError,
  showToastSuccess,
} from "app/components/Toast/ToastNotification";
import AddBroadCast from "./addBroadCast";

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

export default function BroadcastTable() {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(25);
  const [searchTerm, setSearchTerm] = useState("");
  const [dateRange, setDateRange] = useState("");
  const [loading, setLoading] = useState(false);
  const [broadcast, setBroadcast] = useState([]);
  const [filteredBroadCast, setFilteredBroadCast] = useState([]);
  const [BroadCastToDelete, setBroadcastToDelete] = useState(null);
  const [openConfirmDelete, setOpenConfirmDelete] = useState(false);
  const [openAddBroadCast, setOpenAddBroadCast] = useState(false);
  const [openEditBroadCast, setOpenEditBroadCast] = useState(false);
  const [selectedBroadCast, setSelectedBroadCast] = useState(null);
  const [totalrecords, setTotalRecords] = useState(0);

  const handleRefresh = async () => {
    setLoading(true);
    const instance = apiCall2({ useFormData: false });

    try {
      const response = await instance.get(GETBROADCAST);

      const sortedBroadCast = response.data.data.sort(
        (a, b) => new Date(b.date_trans) - new Date(a.date_trans)
      );

      setBroadcast(sortedBroadCast);
      setFilteredBroadCast(sortedBroadCast);
      setTotalRecords(response.data.pageInfo.total);
    } catch (e) {
      const errorMessage =
        e?.response?.data?.message || "Failed to get all broadcast";
      showToastError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleAllFilter = async (
    per_page,
    searchQuery,
    dateRange,
    page = 0
  ) => {
    setLoading(true);
    const instance = apiCall2({ useFormData: false });

    try {
      const response = await instance.get(GETBROADCAST, {
        params: {
          per_page,
          searchQuery,
          startDate: dateRange[0]?.format("YYYY-MM-DD"), // Format dates
          endDate: dateRange[1]?.format("YYYY-MM-DD"),
          page: page + 1, // API might expect a 1-based index for pages
        },
      });

      const sortedBroadCast = response.data.data.sort(
        (a, b) => new Date(b.date_trans) - new Date(a.date_trans)
      );

      setBroadcast(sortedBroadCast);
      setFilteredBroadCast(sortedBroadCast);
      setTotalRecords(response.data.pageInfo.total);
    } catch (e) {
      const errorMessage =
        e?.response?.data?.message || "Failed to get all broadcast";
      showToastError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    handleAllFilter(rowsPerPage, searchTerm, dateRange, page);
  }, [dateRange, page, rowsPerPage, searchTerm]);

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

  const handleGetAllBroadCast = () => {
    handleAllFilter(rowsPerPage, searchTerm, dateRange, page);
  };
  const handleDeleteClick = (hostId) => {
    setBroadcastToDelete(hostId);
    setOpenConfirmDelete(true);
  };
  const handleConfirmDelete = async () => {
    const instance = apiCall({ useFormData: false });
    try {
      await instance.delete(`${DELETEBROADCAST}/${BroadCastToDelete}`);
      showToastSuccess("Broadcast deleted successfully");
      handleRefresh(); // Refresh data after deletion
    } catch (e) {
      const errorMessage =
        e?.response?.data?.message || "Failed to delete BroadCasts";
      showToastError(errorMessage);
      handleGetAllBroadCast();
    } finally {
      setOpenConfirmDelete(false);
      setBroadcastToDelete(null);
    }
  };
  const handleEditBroadCast = (key) => {
    setSelectedBroadCast(key);
    setOpenEditBroadCast(true);
  };
  const handleCloseModal = () => {
    setOpenAddBroadCast(false);
    setOpenEditBroadCast(false);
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
        {/* <DateRangeFilter
          maxWidth={"250px"}
          value={dateRange}
          handleChange={handleDateRangeFilter}
        /> */}
        <CustomSearchInput
          maxWidth={"300px"}
          value={searchTerm}
          handleOnChange={(e) => handleSearch(e.target.value)} // Handle search input change
        />
        {/* <CustomButton color={"primary"} text={"download csv"} /> */}

        <CustomButton
          color={"primary"}
          text={"Add Broadcast"}
          onClick={() => setOpenAddBroadCast(true)}
        />
      </Box>
      <Box overflow="auto">
        <StyledTable style={{ width: "100%" }}>
          <TableHead>
            <TableRow>
              <TableCell align="left">N</TableCell>
              <TableCell align="left">Id</TableCell>
              <TableCell align="left">Destination IP</TableCell>
              <TableCell align="left">Destination Port</TableCell>
              <TableCell align="left">Remarks</TableCell>
              <TableCell align="left">Url</TableCell>
              <TableCell align="left">Protocol</TableCell>
              <TableCell align="left">BankName</TableCell>
              <TableCell width={"20px"}></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={8} align="center">
                  <CircularProgress />
                </TableCell>
              </TableRow>
            ) : broadcast.length === 0 ? (
              <TableRow>
                <TableCell colSpan={8} align="center">
                  No data to show
                </TableCell>
              </TableRow>
            ) : (
              broadcast.map((user, index) => (
                <TableRow key={index}>
                  <TableCell align="left">
                    {index + 1 + page * rowsPerPage}
                  </TableCell>
                  <TableCell align="left">{user.id}</TableCell>
                  <TableCell align="left">{user.destinationip}</TableCell>
                  <TableCell align="left">{user.destinationport}</TableCell>
                  <TableCell align="left">{user.remarks}</TableCell>{" "}
                  <TableCell align="left">{user.url}</TableCell>
                  <TableCell align="left">{user.protocol}</TableCell>
                  <TableCell align="left">{user.bankname}</TableCell>
                  <TableCell
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      flexDirection: "row",
                    }}
                    align="right"
                  >
                    <IconButton onClick={() => handleEditBroadCast(user)}>
                      <Icon color="primary" fontSize="medium">
                        {"edit"}
                      </Icon>
                    </IconButton>
                    <IconButton onClick={() => handleDeleteClick(user.id)}>
                      <Icon color="error" fontSize="medium">
                        {"delete"}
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
        isModalOpen={openAddBroadCast}
        onCancel={handleCloseModal} // Close modal on cancel
        children={
          <AddBroadCast
            onClose={handleCloseModal}
            handleGetAllBroadCast={handleGetAllBroadCast}
          />
        }
      />
      <CustomModal
        isModalOpen={openEditBroadCast}
        onCancel={handleCloseModal} // Close modal on cancel
        children={
          <AddBroadCast
            editable={true}
            BroadcastData={selectedBroadCast}
            onClose={handleCloseModal}
            handleGetAllBroadCast={handleGetAllBroadCast}
          />
        }
      />
      <Dialog
        open={openConfirmDelete}
        onClose={() => setOpenConfirmDelete(false)}
        aria-labelledby="confirm-delete-dialog"
      >
        <DialogTitle id="confirm-delete-dialog">Confirm Delete</DialogTitle>
        <DialogContent>
          Are you sure you want to delete this broadcast?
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
