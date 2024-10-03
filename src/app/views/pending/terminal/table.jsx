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
  Icon, Dialog,
  DialogContent,
  DialogTitle,
  Button,
  DialogActions
} from "@mui/material";
import DateRangeFilter from "app/components/DateRangeFilter";
import CustomSearchInput from "app/components/SearchInput";
import CustomButton from "app/components/Button";
import { StyledTable } from "app/views/styles";
import { StyledTableSection1 } from "app/views/styles";
import { GETPENDINGTERMINAL, CREATETERMINALACCEPT, CREATETERMINALREJECT } from "app/auth/Constants";
import apiCall2 from "app/utils/apiCall2";
import apiCall from "app/utils/apiCall";
import { showToastError, showToastSuccess } from "app/components/Toast/ToastNotification";
import { saveAs } from "file-saver";



export default function PendingTerminalTable() {
  const [openAddPendingTerminal, setOpenAddPendingTerminal] = useState(false);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(50);
  const [PendingTerminal, setPendingTerminal] = useState([])
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [dateRange, setDateRange] = useState([null, null]);
  const [filteredPendingTerminal, setFilteredPendingTerminal] = useState([]);
  const [hostToAccept, setHostToAccept] = useState(null);
  const [hostToReject, setHostToReject] = useState(null);
  const [openConfirmAccept, setOpenConfirmAccept] = useState(false);
  const [openConfirmReject, setOpenConfirmReject] = useState(false);

  const [totalrecords, setTotalRecords] = useState(0);

  const handleAllFilter = async (per_page, searchQuery, dateRange, page = 0) => {
    setLoading(true);
    const instance = apiCall2({ useFormData: false });

    try {
        const response = await instance.get(GETPENDINGTERMINAL, {
            params: {
              per_page,
                searchQuery,
                startDate: dateRange[0]?.format("YYYY-MM-DD"), // Format dates
                endDate: dateRange[1]?.format("YYYY-MM-DD"),
                page: page + 1, // API might expect a 1-based index for pages
            },
        });

      const sortedPendingTerminal =response.data.data.sort(
        (a, b) => new Date(b.datecreated) - new Date(a.datecreated)
      );
  
      setPendingTerminal(sortedPendingTerminal);
      setFilteredPendingTerminal(sortedPendingTerminal);
      setTotalRecords(response.data.pageInfo.total)


    } catch (e) {
      const errorMessage = e?.response?.data?.message || "Failed to get PendingTerminal";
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
  const generateCSV = (PendingTerminal) => {
    const headers = [
     "S/N",
      "Id",
      "Name",
      "Key",
    ];

    const rows = PendingTerminal.map((PendingTerminal,index) => [
      index + 1,
      PendingTerminal.id,
      PendingTerminal.name,
      PendingTerminal.component1,
    ]);

    const csvContent = [
      headers.join(","),
      ...rows.map((row) => row.join(",")),
    ].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    saveAs(blob, "PendingTerminal.csv");
  };
 

  const handleAcceptClick = (hostId) => {
    setHostToAccept(hostId);
    setOpenConfirmAccept(true);
  };
  const handleRejectClick = (hostId) => {
    setHostToReject(hostId);
    setOpenConfirmReject(true);
  };
  const handleConfirmAccept = async () => {
    const instance = apiCall({ useFormData: false });
    try {
      await instance.post(`${CREATETERMINALACCEPT}${hostToAccept}`);
      showToastSuccess("Host deleted successfully");
      handleAllFilter(); 
    } catch (e) {
      const errorMessage =
        e?.response?.data?.message || "Failed to delete Terminal";
      showToastError(errorMessage);
    } finally {
      setOpenConfirmAccept(false);
      setHostToAccept(null);
    }
  };
  const handleConfirmReject = async () => {
    const instance = apiCall({ useFormData: false });
    try {
      await instance.post(`${CREATETERMINALREJECT}${hostToReject}`);
      showToastSuccess("Host deleted successfully");
      handleAllFilter(); // Refresh data after deletion
    } catch (e) {
      const errorMessage =
        e?.response?.data?.message || "Failed to delete Terminal";
      showToastError(errorMessage);
    } finally {
      setOpenConfirmReject(false);
      setHostToReject(null);
    }
  };
  return (
    <>
      <StyledTableSection1>
      <h1>Pending Terminal</h1>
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
          onClick={() => generateCSV(filteredPendingTerminal)}
        />
        </div>
        <CustomButton
          color={"primary"}
          text={"ADD PendingTerminal"}
          onClick={() => setOpenAddPendingTerminal(true)}
        />
      </StyledTableSection1>
      <Box overflow="auto">
        <StyledTable>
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
              <TableCell>Actions</TableCell>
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
          ) : PendingTerminal.length === 0 ? (
            <TableRow>
              <TableCell colSpan={8} align="center">
                No data to show
              </TableCell>
            </TableRow>
            ) : (
            filteredPendingTerminal.map((Terminal, index) => (
                <TableRow key={index}>
                  <TableCell align="left">{index + 1 + page * rowsPerPage}</TableCell>
                  <TableCell align="left">{Terminal.commstype}</TableCell>
                  <TableCell align="left">{Terminal.name}</TableCell>
                  <TableCell align="left">{Terminal.username}</TableCell>
                  <TableCell align="left">{Terminal.gateway}</TableCell>
                  <TableCell align="left">{Terminal.ip}</TableCell>
                  <TableCell align="left">{Terminal.port}</TableCell>
                  <TableCell align="left">{Terminal.ipmode}</TableCell>
              <TableCell align="left">{Terminal.apn}</TableCell>
              <TableCell align="left">{Terminal.remarks}</TableCell>
              <TableCell align="left">{Terminal.datecreated}</TableCell>
              <TableCell align="left">{Terminal.addedby}</TableCell>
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
                    {/* <IconButton onClick={() => handleEditTerminal(Terminal)}>
                      <Icon color="primary" fontSize="medium">
                        {"edit"}
                      </Icon>
                    </IconButton> */}
                    <IconButton onClick={() => handleAcceptClick(Terminal.id)}>
                      <Icon color="primary" fontSize="medium">
                        {"accept"}
                      </Icon>
                    </IconButton>
                    <IconButton onClick={() => handleRejectClick(Terminal.id)}>
                      <Icon color="error" fontSize="medium">
                        {"reject"}
                      </Icon>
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
      <Dialog
        open={openConfirmAccept}
        onClose={() => setOpenConfirmAccept(false)}
        aria-labelledby="confirm-accept-dialog"
      >
        <DialogTitle id="confirm-accept-dialog">Confirm Acceptance</DialogTitle>
        <DialogContent>
          Are you sure you want to accept this terminal?
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenConfirmReject(false)} color="primary">
            Cancel
          </Button>
          <Button onClick={handleConfirmAccept} color="error">
            Accept
          </Button>
        </DialogActions>
      </Dialog>
      <Dialog
        open={openConfirmReject}
        onClose={() => setOpenConfirmReject(false)}
        aria-labelledby="confirm-reject-dialog"
      >
        <DialogTitle id="confirm-reject-dialog">Confirm Rejection</DialogTitle>
        <DialogContent>
          Are you sure you want to reject this terminal?
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenConfirmReject(false)} color="primary">
            Cancel
          </Button>
          <Button onClick={handleConfirmReject} color="error">
            Reject
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}