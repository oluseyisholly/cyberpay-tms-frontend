import { useState, useEffect } from "react";
import {
  Box,
  TableRow,
  TableBody,
  TableCell,
  TableHead,
  TablePagination,
  CircularProgress,
  DialogActions,
  DialogContent,
  Dialog,
  DialogTitle,
  Button,
  IconButton,
  Icon,
} from "@mui/material";
import dayjs from "dayjs";
import DateRangeFilter from "app/components/DateRangeFilter";
import CustomSearchInput from "app/components/SearchInput";
import CustomButton from "app/components/Button";
import {
  StyledButtonWrapper,
  StyledTable,
  StyledTableSection1,
} from "app/views/styles";
import apiCall2 from "app/utils/apiCall2";
import { GETCALLHOME, DELETECALLHOME } from "app/auth/Constants";
import {
  showToastError,
  showToastSuccess,
} from "app/components/Toast/ToastNotification";
import AddCallHome from "./addCallHome";
import { useProfile } from "app/contexts/ProfileContext";
import CustomModal from "app/components/CustomModal";
import apiCall from "app/utils/apiCall";

export default function CallHomeTable() {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(50);

  const { CallHome, setCallHome } = useProfile();
  const [loading, setLoading] = useState(false);
  const [openAddCallhome, setOpenAddCallhome] = useState(false);
  const [CallhomeToDelete, setCallhomeToDelete] = useState(null);
  const [openConfirmDelete, setOpenConfirmDelete] = useState(false);
  const [openEditCallhome, setOpenEditCallhome] = useState(false);
  const [selectedCallhome, setSelectedCallhome] = useState(null);
  const [filteredCallHome, setFilteredCallHome] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [dateRange, setDateRange] = useState("");
  const [totalrecords, setTotalRecords] = useState(0);

  const getCallHome = async () => {
    setLoading(true); // Start loading
    const instance = apiCall2({ useFormData: false });
    try {
      const response = await instance.get(GETCALLHOME);
      setCallHome(response.data.data);
    } catch (e) {
      const errorMessage =
        e?.response?.data?.message || "Failed to get all CallHome";
      showToastError(errorMessage);
    } finally {
      setLoading(false); // End loading
    }
  };
  useEffect(() => {
    getCallHome();
  }, []);
  const handleAllFilter = async (
    per_page,
    searchQuery,
    dateRange,
    page = 0
  ) => {
    setLoading(true);
    const instance = apiCall2({ useFormData: false });

    try {
      const response = await instance.get(GETCALLHOME, {
        params: {
          per_page,
          searchQuery,
          startDate: dateRange[0]?.format("YYYY-MM-DD"), // Format dates
          endDate: dateRange[1]?.format("YYYY-MM-DD"),
          page: page + 1, // API might expect a 1-based index for pages
        },
      });

      const sortedCallHome = response.data.data.sort(
        (a, b) => new Date(b.date_trans) - new Date(a.date_trans)
      );

      setCallHome(sortedCallHome);
      setFilteredCallHome(sortedCallHome);
      setTotalRecords(response.data.pageInfo.total);
    } catch (e) {
      const errorMessage =
        e?.response?.data?.message || "Failed to get CallHome";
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

  const handleGetAllCallHome = () => {
    handleAllFilter(rowsPerPage, searchTerm, dateRange, page);
  };

  const handleDeleteClick = (hostId) => {
    setCallhomeToDelete(hostId);
    setOpenConfirmDelete(true);
  };
  const handleConfirmDelete = async () => {
    const instance = apiCall({ useFormData: false });
    try {
      await instance.delete(`${DELETECALLHOME}/${CallhomeToDelete}`);
      showToastSuccess("Call Home deleted successfully");
      // getCallHome(); // Refresh data after deletion
      handleGetAllCallHome();
    } catch (e) {
      const errorMessage =
        e?.response?.data?.message || "Failed to delete Callhomes";
      showToastError(errorMessage);
    } finally {
      setOpenConfirmDelete(false);
      setCallhomeToDelete(null);
    }
  };
  const handleEditCallhome = (key) => {
    setSelectedCallhome(key);
    setOpenEditCallhome(true);
  };
  const handleCloseModal = () => {
    setOpenAddCallhome(false);
    setOpenEditCallhome(false);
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
          handleOnChange={(e) => handleSearch(e.target.value)} // Handle search input change
          placeholder={"search by name, IP, port"}
        />
        {/* <CustomButton color={"primary"} text={"download csv"} /> */}
        <StyledButtonWrapper>
          <CustomButton
            color={"primary"}
            text={"Add CallHome"}
            onClick={() => setOpenAddCallhome(true)}
          />
        </StyledButtonWrapper>
      </StyledTableSection1>
      <Box overflow="auto">
        <StyledTable style={{ width: "1400px" }}>
          <TableHead>
            <TableRow>
              <TableCell align="left">N</TableCell>

              <TableCell align="left">Name</TableCell>
              <TableCell align="left">Interval</TableCell>
              <TableCell align="left">IP</TableCell>
              <TableCell align="left">Port</TableCell>
              <TableCell align="left">Download Time</TableCell>
              <TableCell align="left">Available</TableCell>
              <TableCell align="left">Added By</TableCell>
              {/* <TableCell align="left">Date Created</TableCell> */}
              {/* <TableCell align="left">Name Created</TableCell>
              <TableCell align="left">Date Modified</TableCell>
              <TableCell align="left">Name Modified</TableCell> */}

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
            ) : CallHome.length === 0 ? (
              <TableRow>
                <TableCell colSpan={20} align="center">
                  No data to show
                </TableCell>
              </TableRow>
            ) : (
              filteredCallHome.map((callhome, index) => (
                <TableRow key={index}>
                  {" "}
                  <TableCell align="left">
                    {index + 1 + page * rowsPerPage}
                  </TableCell>
                  <TableCell align="left">{callhome.name}</TableCell>
                  <TableCell align="left">{callhome.interval}</TableCell>
                  <TableCell align="left">{callhome.ip}</TableCell>
                  <TableCell align="left">{callhome.port}</TableCell>
                  <TableCell align="left">
                    {callhome.remotedownloadtime}
                  </TableCell>
                  <TableCell align="left">{callhome.ifavailable}</TableCell>
                  <TableCell align="left">{callhome.addedby}</TableCell>
                  {/* <TableCell align="left">{callhome.datecreated}</TableCell> */}
                  {/* <TableCell align="left">{callhome.namecreated}</TableCell>
                  <TableCell align="left">{callhome.datemodified}</TableCell>
                  <TableCell align="left">{callhome.namemodified}</TableCell> */}
                  <TableCell
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      flexDirection: "row",
                    }}
                    align="right"
                  >
                    <IconButton onClick={() => handleEditCallhome(callhome)}>
                      <Icon color="primary" fontSize="medium">
                        {"edit"}
                      </Icon>
                    </IconButton>
                    <IconButton onClick={() => handleDeleteClick(callhome.id)}>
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
        isModalOpen={openAddCallhome}
        modalWidth={"500px"}
        onCancel={() => setOpenAddCallhome(false)}
        children={
          <>
            <AddCallHome
              editable={false}
              onClose={() => setOpenAddCallhome(false)}
              handleGetAllCallHome={handleGetAllCallHome}
            />
          </>
        }
      />
      <CustomModal
        isModalOpen={openEditCallhome}
        onCancel={handleCloseModal} // Close modal on cancel
        children={
          <AddCallHome
            editable={true}
            CallHomeData={selectedCallhome}
            onClose={handleCloseModal}
            handleGetAllCallHome={handleGetAllCallHome}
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
          Are you sure you want to delete this callhome?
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
