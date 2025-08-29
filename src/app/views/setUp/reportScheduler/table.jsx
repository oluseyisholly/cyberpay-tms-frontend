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
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  CircularProgress,
} from "@mui/material";
import dayjs from "dayjs";
import DateRangeFilter from "app/components/DateRangeFilter";
import CustomSearchInput from "app/components/SearchInput";
import CustomButton from "app/components/Button";
import { StyledTable, StyledTableSection1 } from "app/views/styles";
import CustomModal from "app/components/CustomModal";
// import AddReportScheduler from "./addReportScheduler";
import apiCall2 from "app/utils/apiCall2";
import apiCall from "app/utils/apiCall";
import {
  GETREPORTSCHEDULER,
  DELETEREPORTSCHEDULER,
  GETBANK,
} from "app/auth/Constants";
import {
  showToastError,
  showToastSuccess,
} from "app/components/Toast/ToastNotification";
import { errorResolver, mapOptions } from "app/utils/utils";
import AddReportScheduler from "./add";

export default function ReportSchedulerTable() {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(50);
  const [openAddReportScheduler, setOpenAddReportScheduler] = useState(false);
  const [openEditReportScheduler, setOpenEditReportScheduler] = useState(false);
  const [reportScheduler, setReportScheduler] = useState([]);
  const [selectedReportScheduler, setSelectedReportScheduler] = useState(null); //
  const [openConfirmDelete, setOpenConfirmDelete] = useState(false);
  const [reportSchedulerToDelete, setReportSchedulerToDelete] = useState(null); //
  const [loading, setLoading] = useState(false);
  const [filteredReportSchedulers, setFilteredReportSchedulers] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [dateRange, setDateRange] = useState("");
  const [bank, setBank] = useState([]);

  const GetBanks = async () => {
    setLoading(true);
    const instance = apiCall2({ useFormData: false });

    try {
      const response = await instance.get(GETBANK);

      setBank(response?.data?.data);
    } catch (e) {
      // const errorMessage =
      //   e?.response?.data?.message || "Failed to get all Profile";
      // showToastError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleAllFilter = async (per_page, searchQuery, dateRange) => {
    setLoading(true);
    const instance = apiCall2({ useFormData: false });

    try {
      const response = await instance.get(GETREPORTSCHEDULER, {
        params: {
          per_page,
          searchQuery,
          startDate: dateRange[0]?.format("YYYY-MM-DD"), // Format dates
          endDate: dateRange[1]?.format("YYYY-MM-DD"),
        },
      });

      setReportScheduler(response?.data?.data);
      setFilteredReportSchedulers(response?.data?.data);
    } catch (e) {
      showToastError(errorResolver(e, "Failed to get schedulers"));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    handleAllFilter(rowsPerPage, searchTerm, dateRange);
    GetBanks();
  }, [rowsPerPage, searchTerm, dateRange]);

  const handleSearch = (term) => {
    setSearchTerm(term);
    setPage(0);
    handleAllFilter(rowsPerPage, term, dateRange);
  };

  const handleGetAllReportSchedulers = () => {
    handleAllFilter(rowsPerPage, searchTerm, dateRange);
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

  const handleEditReportScheduler = (reportScheduler) => {
    setSelectedReportScheduler(reportScheduler);
    setOpenEditReportScheduler(true);
  };

  const handleDeleteClick = (reportSchedulerId) => {
    setReportSchedulerToDelete(reportSchedulerId);
    setOpenConfirmDelete(true);
  };

  const handleConfirmDelete = async () => {
    const instance = apiCall({ useFormData: false });
    try {
      await instance.delete(
        `${DELETEREPORTSCHEDULER}${reportSchedulerToDelete}`
      );
      showToastSuccess("ReportScheduler deleted successfully");
      handleGetAllReportSchedulers();
    } catch (e) {
      showToastError(errorResolver(e));
    } finally {
      setOpenConfirmDelete(false);
      setReportSchedulerToDelete(null);
    }
  };

  const handleCloseModal = () => {
    setOpenAddReportScheduler(false);
    setOpenEditReportScheduler(false);
  };

  return (
    <>
      <StyledTableSection1>
        <div>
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
          {/* <CustomButton
          color={"primary"}
          text={"download csv"}
          onClick={() => generateCSV(filteredReportSchedulers)}
        /> */}
        </div>

        <CustomButton
          color={"primary"}
          text={"ADD ReportScheduler"}
          onClick={() => setOpenAddReportScheduler(true)}
        />
      </StyledTableSection1>
      <Box overflow="auto">
        <StyledTable>
          <TableHead>
            <TableRow>
              <TableCell align="left">Id</TableCell>
              <TableCell align="left">Merchant Id</TableCell>
              <TableCell align="left">Bank Name</TableCell>
              <TableCell align="left">Emails</TableCell>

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
            ) : reportScheduler.length === 0 ? (
              <TableRow>
                <TableCell colSpan={8} align="center">
                  No data to show
                </TableCell>
              </TableRow>
            ) : (
              filteredReportSchedulers.map((reportScheduler, index) => (
                <TableRow key={index}>
                  <TableCell align="left">{reportScheduler.id}</TableCell>
                  <TableCell align="left">
                    {reportScheduler.merchantId}
                  </TableCell>
                  <TableCell align="left">{reportScheduler.bankname}</TableCell>
                  <TableCell align="left">{reportScheduler.emails}</TableCell>
                  <TableCell
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      flexDirection: "row",
                    }}
                    align="right"
                  >
                    <IconButton
                      onClick={() => handleEditReportScheduler(reportScheduler)}
                    >
                      <Icon color="primary" fontSize="medium">
                        {"edit"}
                      </Icon>
                    </IconButton>
                    <IconButton
                      onClick={() => handleDeleteClick(reportScheduler.id)}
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
          count={reportScheduler.length}
          onPageChange={handleChangePage}
          rowsPerPageOptions={[25, 50, 100]}
          onRowsPerPageChange={handleChangeRowsPerPage}
          nextIconButtonProps={{ "aria-label": "Next Page" }}
          backIconButtonProps={{ "aria-label": "Previous Page" }}
        />
      </Box>
      <CustomModal
        isModalOpen={openAddReportScheduler}
        onCancel={handleCloseModal} // Close modal on cancel
        children={
          <AddReportScheduler
            onClose={handleCloseModal}
            handleGetAllReportSchedulers={handleGetAllReportSchedulers}
            bank={bank}
          />
        }
      />

      <CustomModal
        isModalOpen={openEditReportScheduler}
        onCancel={handleCloseModal} // Close modal on cancel
        children={
          <AddReportScheduler
            editable={true}
            reportSchedulerData={selectedReportScheduler}
            onClose={handleCloseModal}
            handleGetAllReportSchedulers={handleGetAllReportSchedulers}
            bank={bank}
          />
        }
      />

      {/* Confirmation Dialog for Deletion */}
      <Dialog
        open={openConfirmDelete}
        onClose={() => setOpenConfirmDelete(false)}
        aria-labelledby="confirm-delete-dialog"
      >
        <DialogTitle id="confirm-delete-dialog">Confirm Delete</DialogTitle>
        <DialogContent>
          Are you sure you want to delete this scheduler?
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
