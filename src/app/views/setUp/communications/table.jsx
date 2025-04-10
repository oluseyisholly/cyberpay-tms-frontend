import { useState, useEffect } from "react";
import {
  Box,
  TableRow,
  TableBody,
  TableCell,
  TableHead,
  TablePagination,
  CircularProgress,
  IconButton,
  Icon,
  Dialog,
  DialogActions,
  DialogTitle,
  DialogContent,
  Button,
} from "@mui/material";
import DateRangeFilter from "app/components/DateRangeFilter";
import CustomSearchInput from "app/components/SearchInput";
import CustomButton from "app/components/Button";
import CustomModal from "app/components/CustomModal";
import { StyledButtonWrapper, StyledTable } from "app/views/styles";
import { StyledTableSection1 } from "app/views/styles";
import { GETCOMMS, DELETECOMMS } from "app/auth/Constants";
import apiCall2 from "app/utils/apiCall2";
import {
  showToastError,
  showToastSuccess,
} from "app/components/Toast/ToastNotification";
import { saveAs } from "file-saver";
import apiCall from "app/utils/apiCall";
import AddComms from "./addComms";

export default function CommunicationsTable() {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(50);
  const [Communications, setCommunications] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [dateRange, setDateRange] = useState("");
  const [filteredCommunications, setFilteredCommunications] = useState([]);
  const [CommsToDelete, setCommsToDelete] = useState(null);
  const [openConfirmDelete, setOpenConfirmDelete] = useState(false);
  const [openAddComms, setOpenAddComms] = useState(false);
  const [openEditComms, setOpenEditComms] = useState(false);
  const [selectedComms, setSelectedComms] = useState(null);

  const getCommunications = async () => {
    setLoading(true); // Start loading
    const instance = apiCall2({ useFormData: false });
    try {
      const response = await instance.get(GETCOMMS);
      const sortedCommunications = response.data.data.sort(
        (a, b) => new Date(b.datecreated) - new Date(a.datecreated)
      );
      setCommunications(sortedCommunications);
      setFilteredCommunications(sortedCommunications);
    } catch (e) {
      const errorMessage =
        e?.response?.data?.message || "Failed to get all Communicationss";
      showToastError(errorMessage);
    } finally {
      setLoading(false); // End loading
    }
  };
  useEffect(() => {
    getCommunications();
  }, []);

  const [totalrecords, setTotalRecords] = useState(0);

  const handleAllFilter = async (
    per_page,
    searchQuery,
    dateRange,
    page = 0
  ) => {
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

      const sortedCommunications = response.data.data.sort(
        (a, b) => new Date(b.datecreated) - new Date(a.datecreated)
      );

      setCommunications(sortedCommunications);
      setFilteredCommunications(sortedCommunications);
      setTotalRecords(response.data.pageInfo.total);
    } catch (e) {
      const errorMessage =
        e?.response?.data?.message || "Failed to get Communications";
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
    setPage(0);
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

  const handleGetAllComms = () => {
    handleAllFilter(rowsPerPage, searchTerm, dateRange, page);
  };

  const generateCSV = (Communications) => {
    const headers = ["S/N", "Id", "Name", "Key"];

    const rows = Communications.map((Communications, index) => [
      index + 1,
      Communications.id,
      Communications.name,
      Communications.commstype,
      Communications.name,
      Communications.username,
      Communications.gateway,
      Communications.ip,
      Communications.port,
      Communications.ipmode,
      Communications.apn,
      Communications.remarks,
      Communications.datecreated,
      Communications.addedby,
    ]);

    const csvContent = [
      headers.join(","),
      ...rows.map((row) => row.join(",")),
    ].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    saveAs(blob, "Communications.csv");
  };

  const handleDeleteClick = (hostId) => {
    setCommsToDelete(hostId);
    setOpenConfirmDelete(true);
  };
  const handleConfirmDelete = async () => {
    const instance = apiCall({ useFormData: false });
    try {
      await instance.delete(`${DELETECOMMS}/${CommsToDelete}`);
      showToastSuccess("Comms deleted successfully");
      handleGetAllComms();
    } catch (e) {
      const errorMessage =
        e?.response?.data?.message || "Failed to delete Comms";
      showToastError(errorMessage);
    } finally {
      setOpenConfirmDelete(false);
      setCommsToDelete(null);
    }
  };
  const handleEditComms = (key) => {
    setSelectedComms(key);
    setOpenEditComms(true);
  };
  const handleCloseModal = () => {
    setOpenAddComms(false);
    setOpenEditComms(false);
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
          handleOnChange={(e) => {
            handleSearch(e.target.value);
          }}
        />
        {/* <CustomButton
            color={"primary"}
            text={"download csv"}
            onClick={() => generateCSV(filteredCommunications)}
          /> */}

        <StyledButtonWrapper>
          <CustomButton
            color={"primary"}
            text={"ADD Communications"}
            onClick={() => setOpenAddComms(true)}
          />
        </StyledButtonWrapper>
      </StyledTableSection1>
      <Box overflow="auto">
        <StyledTable style={{ width: "1400px" }}>
          <TableHead>
            <TableRow>
              <TableCell align="left">N</TableCell>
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
                <TableCell colSpan={8} align="center">
                  <CircularProgress />
                </TableCell>
              </TableRow>
            ) : Communications.length === 0 ? (
              <TableRow>
                <TableCell colSpan={8} align="center">
                  No data to show
                </TableCell>
              </TableRow>
            ) : (
              filteredCommunications.map((Communication, index) => (
                <TableRow key={index}>
                  <TableCell align="left">
                    {index + 1 + page * rowsPerPage}
                  </TableCell>
                  <TableCell align="left">{Communication.commstype}</TableCell>
                  <TableCell align="left">{Communication.name}</TableCell>
                  <TableCell align="left">{Communication.username}</TableCell>
                  <TableCell align="left">{Communication.gateway}</TableCell>
                  <TableCell align="left">{Communication.ip}</TableCell>
                  <TableCell align="left">{Communication.port}</TableCell>
                  <TableCell align="left">{Communication.ipmode}</TableCell>
                  <TableCell align="left">{Communication.apn}</TableCell>
                  <TableCell align="left">{Communication.remarks}</TableCell>
                  <TableCell align="left">
                    {Communication.datecreated}
                  </TableCell>
                  <TableCell align="left">{Communication.addedby}</TableCell>

                  <TableCell
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      flexDirection: "row",
                    }}
                    align="right"
                  >
                    <IconButton onClick={() => handleEditComms(Communication)}>
                      <Icon color="primary" fontSize="medium">
                        {"edit"}
                      </Icon>
                    </IconButton>
                    <IconButton
                      onClick={() => handleDeleteClick(Communication.id)}
                    >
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
        isModalOpen={openAddComms}
        onCancel={handleCloseModal} // Close modal on cancel
        children={
          <AddComms
            onClose={handleCloseModal}
            handleGetAllComms={handleGetAllComms}
          />
        }
      />
      <CustomModal
        isModalOpen={openEditComms}
        onCancel={handleCloseModal} // Close modal on cancel
        children={
          <AddComms
            editable={true}
            CommsData={selectedComms}
            onClose={handleCloseModal}
            handleGetAllComms={handleGetAllComms}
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
          Are you sure you want to delete this Comms?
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
