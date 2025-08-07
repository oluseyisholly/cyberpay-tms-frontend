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
  DialogTitle,
  DialogContent,
  Button,
  CircularProgress,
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
import CustomModal from "app/components/CustomModal";
import AddHostKeys from "./addHostKeys";
import { GETKEYS, DELETEKEY } from "app/auth/Constants";
import {
  showToastError,
  showToastSuccess,
} from "app/components/Toast/ToastNotification";
import apiCall2 from "app/utils/apiCall2";
import apiCall from "app/utils/apiCall";
import { saveAs } from "file-saver";
import { useProfile } from "app/contexts/ProfileContext";
import { debounce } from "lodash";
import { debounceTimer } from "app/utils/utils";
import { useCallback } from "react";

export default function HostKeysTable() {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(50);
  const [openAddHostKeys, setOpenAddHostKeys] = useState(false);
  const [openEditHostKeys, setOpenEditHostKeys] = useState(false);
  const { hostKeys, setHostKeys } = useProfile();
  const [loading, setLoading] = useState(false);
  const [selectedHostKeys, setSelectedHostKeys] = useState(null); // State to store selected keys data
  const [hostKeysToDelete, setHostKeysToDelete] = useState(null);
  const [openConfirmDelete, setOpenConfirmDelete] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [dateRange, setDateRange] = useState([dayjs(), dayjs()]);
  const [filteredHostKeys, setFilteredHostKeys] = useState([]);

  const getHostKeys = async () => {
    setLoading(true); // Start loading
    const instance = apiCall2({ useFormData: false });
    try {
      const response = await instance.get(GETKEYS);
      const sortedhostkeys = response.data.data.sort(
        (a, b) => new Date(b.datecreated) - new Date(a.datecreated)
      );
      setHostKeys(sortedhostkeys);
      setFilteredHostKeys(sortedhostkeys);
    } catch (e) {
      const errorMessage =
        e?.response?.data?.message || "Failed to get all keyss";
      showToastError(errorMessage);
    } finally {
      setLoading(false); // End loading
    }
  };
  useEffect(() => {
    getHostKeys();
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
      const response = await instance.get(GETKEYS, {
        params: {
          per_page,
          searchQuery,
          startDate: dateRange[0]?.format("YYYY-MM-DD"), // Format dates
          endDate: dateRange[1]?.format("YYYY-MM-DD"),
          page: page + 1, // API might expect a 1-based index for pages
        },
      });

      const sortedHost = response.data.data.sort(
        (a, b) => new Date(b.datecreated) - new Date(a.datecreated)
      );

      setHostKeys(sortedHost);
      setFilteredHostKeys(sortedHost);
      setTotalRecords(response.data.pageInfo.total);
    } catch (e) {
      const errorMessage = e?.response?.data?.message || "Failed to get Host";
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

  const debouncedSearch = useCallback(
    debounce(handleSearch, debounceTimer),
    []
  );

  const handleDateRangeFilter = (range) => {
    setDateRange(range);
    handleAllFilter(rowsPerPage, searchTerm, range);
  };
  const handleGetAllKeys = () => {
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
  const generateCSV = (hostkeys) => {
    const headers = ["S/N", "Id", "Name", "Key"];

    const rows = hostkeys.map((transaction, index) => [
      index + 1,
      transaction.id,
      transaction.name,
      transaction.component1,
    ]);

    const csvContent = [
      headers.join(","),
      ...rows.map((row) => row.join(",")),
    ].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    saveAs(blob, "hostkeys.csv");
  };
  const handleCloseModal = () => {
    setOpenAddHostKeys(false);
    setOpenEditHostKeys(false);
  };

  const handleEditHostKeys = (key) => {
    setSelectedHostKeys(key);
    setOpenEditHostKeys(true);
  };

  const handleDeleteClick = (hostId) => {
    setHostKeysToDelete(hostId);
    setOpenConfirmDelete(true);
  };
  const handleConfirmDelete = async () => {
    const instance = apiCall({ useFormData: false });
    try {
      await instance.delete(`${DELETEKEY}${hostKeysToDelete}`);
      showToastSuccess("keys deleted successfully");
      getHostKeys(); // Refresh data after deletion
    } catch (e) {
      const errorMessage =
        e?.response?.data?.message || "Failed to delete keys";
      showToastError(errorMessage);
    } finally {
      setOpenConfirmDelete(false);
      setHostKeysToDelete(null);
    }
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
            debouncedSearch(e.target.value);
          }}
        />
        {/* <CustomButton
          color={"primary"}
          text={"download csv"}
          onClick={() => generateCSV(filteredHostKeys)}
        /> */}
        <StyledButtonWrapper>
          <CustomButton
            color={"primary"}
            text={"Add Host Keys"}
            onClick={() => setOpenAddHostKeys(true)}
          />
        </StyledButtonWrapper>
      </StyledTableSection1>
      <Box overflow="auto">
        <StyledTable>
          <TableHead>
            <TableRow>
              <TableCell align="left">N</TableCell>
              <TableCell align="left">Id</TableCell>
              <TableCell align="left">Name</TableCell>
              <TableCell align="left">key</TableCell>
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
            ) : hostKeys.length === 0 ? (
              <TableRow>
                <TableCell colSpan={8} align="center">
                  No data to show
                </TableCell>
              </TableRow>
            ) : (
              filteredHostKeys.map((hostKey, index) => (
                <TableRow key={index}>
                  <TableCell align="left">
                    {index + 1 + page * rowsPerPage}
                  </TableCell>
                  <TableCell align="left">{hostKey.id}</TableCell>
                  <TableCell align="left">{hostKey.name}</TableCell>
                  <TableCell align="left">{hostKey.component1}</TableCell>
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
                    <IconButton onClick={() => handleEditHostKeys(hostKey)}>
                      <Icon color="primary" fontSize="medium">
                        {"edit"}
                      </Icon>
                    </IconButton>
                    <IconButton onClick={() => handleDeleteClick(hostKey.id)}>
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
        isModalOpen={openAddHostKeys}
        onCancel={handleCloseModal} // Close modal on cancel
        children={
          <AddHostKeys
            onClose={handleCloseModal}
            handleGetAllKeys={handleGetAllKeys}
          />
        }
      />

      <CustomModal
        isModalOpen={openEditHostKeys}
        onCancel={handleCloseModal} // Close modal on cancel
        children={
          <AddHostKeys
            editable={true}
            hostkeyData={selectedHostKeys}
            onClose={handleCloseModal}
            handleGetAllKeys={handleGetAllKeys}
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
          Are you sure you want to delete this keys?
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
