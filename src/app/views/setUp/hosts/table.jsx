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
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Button,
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
import AddHosts from "./addHosts";
import CustomModal from "app/components/CustomModal";
import apiCall2 from "app/utils/apiCall2";
import apiCall from "app/utils/apiCall";
import {
  showToastError,
  showToastSuccess,
} from "app/components/Toast/ToastNotification";
import { GETHOST, DELETEHOST } from "app/auth/Constants";
import { saveAs } from "file-saver";
import { useProfile } from "app/contexts/ProfileContext";
import { debounce } from "lodash";
import { debounceTimer } from "app/utils/utils";
import { useCallback } from "react";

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

export default function HostsTable() {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(50);
  const [openAddHosts, setOpenAddHosts] = useState(false);
  const [openEditHosts, setOpenEditHosts] = useState(false);
  const { hosts, setHosts } = useProfile();
  const [selectedHost, setSelectedHost] = useState(null); // State to store selected host data
  const [hostToDelete, setHostToDelete] = useState(null);
  const [openConfirmDelete, setOpenConfirmDelete] = useState(false);
  const [loading, setLoading] = useState(false);
  const [filteredHost, setFilteredHost] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [dateRange, setDateRange] = useState([dayjs(), dayjs()]);

  const getHosts = async () => {
    setLoading(true); // Start loading
    const instance = apiCall2({ useFormData: false });
    try {
      const response = await instance.get(GETHOST);
      setHosts(response.data.data);
    } catch (e) {
      const errorMessage =
        e?.response?.data?.message || "Failed to get all hosts";
      showToastError(errorMessage);
    } finally {
      setLoading(false); // End loading
    }
  };
  useEffect(() => {
    getHosts();
  }, []);
  const handleAllFilter = async (per_page, searchQuery, dateRange) => {
    setLoading(true);
    const instance = apiCall2({ useFormData: false });

    try {
      const response = await instance.get(GETHOST, {
        params: {
          per_page,
          searchQuery,
          startDate: dateRange[0]?.format("YYYY-MM-DD"), // Format dates
          endDate: dateRange[1]?.format("YYYY-MM-DD"),
        },
      });

      const sortedHost = response.data.data.sort(
        (a, b) => new Date(b.datecreated) - new Date(a.datecreated)
      );

      setHosts(sortedHost);
      setFilteredHost(sortedHost);
    } catch (e) {
      const errorMessage =
        e?.response?.data?.message || "Failed to get HostKeys";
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

  const handleGetAllHosts = () => {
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
  const generateCSV = (hosts) => {
    const headers = ["S/N", "Id", "Name", "IP", "SSL", "Port"];

    const rows = hosts.map((host, index) => [
      index + 1,
      host.id,
      host.name,
      host.ip,
      host.ssl,
      host.port,
    ]);

    const csvContent = [
      headers.join(","),
      ...rows.map((row) => row.join(",")),
    ].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    saveAs(blob, "Host.csv");
  };
  const handleCloseModal = () => {
    setOpenAddHosts(false);
    setOpenEditHosts(false);
  };

  const handleEditHost = (host) => {
    setSelectedHost(host);
    setOpenEditHosts(true);
  };

  const handleDeleteClick = (hostId) => {
    setHostToDelete(hostId);
    setOpenConfirmDelete(true);
  };
  const handleConfirmDelete = async () => {
    const instance = apiCall({ useFormData: false });
    try {
      await instance.delete(`${DELETEHOST}${hostToDelete}`);
      showToastSuccess("Host deleted successfully");
      handleGetAllHosts();
    } catch (e) {
      const errorMessage =
        e?.response?.data?.message || "Failed to delete hosts";
      showToastError(errorMessage);
    } finally {
      setOpenConfirmDelete(false);
      setHostToDelete(null);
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
          maxWidth={"300px"}
          value={searchTerm}
          handleOnChange={(e) => debouncedSearch(e.target.value)} // Handle search input change
        />
        {/* <CustomButton
          color={"primary"}
          text={"download csv"}
          onClick={() => generateCSV(filteredHost)}
        /> */}
        <StyledButtonWrapper>
          <CustomButton
            color={"primary"}
            text={"ADD HOSTS"}
            onClick={() => setOpenAddHosts(true)}
          />
        </StyledButtonWrapper>
      </StyledTableSection1>
      <Box overflow="auto">
        <StyledTable>
          <TableHead>
            <TableRow>
              <TableCell align="left">SN</TableCell>
              <TableCell align="left">Id</TableCell>
              <TableCell align="left">Name</TableCell>
              <TableCell align="left">Ip</TableCell>
              <TableCell align="left">port</TableCell>
              <TableCell align="left">ssl</TableCell>
              <TableCell align="left"></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={20} align="center">
                  <CircularProgress />
                </TableCell>
              </TableRow>
            ) : hosts.length === 0 ? (
              <TableRow>
                <TableCell colSpan={20} align="center">
                  No data to show
                </TableCell>
              </TableRow>
            ) : (
              filteredHost.map((Host, index) => (
                <TableRow key={index}>
                  <TableCell align="left">{index + 1}</TableCell>
                  <TableCell align="left">{Host.id}</TableCell>
                  <TableCell align="left">{Host.name}</TableCell>
                  <TableCell align="left">{Host.ip}</TableCell>
                  <TableCell align="left">{Host.port}</TableCell>
                  <TableCell align="left">{String(Host.ssl)}</TableCell>{" "}
                  {/* Ensure SSL is displayed as a string */}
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
                    <IconButton onClick={() => handleEditHost(Host)}>
                      <Icon color="primary" fontSize="medium">
                        {"edit"}
                      </Icon>
                    </IconButton>
                    <IconButton onClick={() => handleDeleteClick(Host.id)}>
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
          count={hosts.length}
          onPageChange={handleChangePage}
          rowsPerPageOptions={[25, 50, 100]}
          onRowsPerPageChange={handleChangeRowsPerPage}
          nextIconButtonProps={{ "aria-label": "Next Page" }}
          backIconButtonProps={{ "aria-label": "Previous Page" }}
        />
      </Box>
      <CustomModal
        isModalOpen={openAddHosts}
        onCancel={handleCloseModal} // Close modal on cancel
        children={
          <AddHosts
            onClose={handleCloseModal}
            handleGetAllHosts={handleGetAllHosts}
          />
        }
      />

      <CustomModal
        isModalOpen={openEditHosts}
        onCancel={handleCloseModal} // Close modal on cancel
        children={
          <AddHosts
            editable={true}
            hostData={selectedHost}
            onClose={handleCloseModal}
            handleGetAllHosts={handleGetAllHosts}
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
