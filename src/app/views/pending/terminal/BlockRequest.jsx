import { useState, useEffect } from "react";
import {
  Box,
  TableRow,
  TableBody,
  TableCell,
  TableHead,
  IconButton,
  TablePagination,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Button,
  Typography,
} from "@mui/material";
import dayjs from "dayjs";
import { StyledTable, StyledTableSection1 } from "app/views/styles";
import apiCall2 from "app/utils/apiCall2";
import apiCall from "app/utils/apiCall";
import CustomSearchInput from "app/components/SearchInput";
import DateRangeFilter from "app/components/DateRangeFilter";
import {
  showToastError,
  showToastSuccess,
} from "app/components/Toast/ToastNotification";
import {
  GETBLOCKREQUESTTERMINAL,
  TERMINALBLOCKREJECT,
  TERMINALBLOCKACCEPT,
} from "app/auth/Constants";
import CustomModal from "app/components/CustomModal";
import View from "./view";
import { Visibility } from "@mui/icons-material";
import { verifyData } from "app/utils/constant";

export default function BlockRequest() {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(50);

  const [Terminal, setTerminal] = useState([]);
  const [hostToAccept, setHostToAccept] = useState(null);
  const [hostToReject, setHostToReject] = useState(null);

  const [openConfirmAccept, setOpenConfirmAccept] = useState(false);
  const [openConfirmReject, setOpenConfirmReject] = useState(false);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [dateRange, setDateRange] = useState([dayjs(), dayjs()]);
  const [totalrecords, setTotalRecords] = useState(0);
  const [filteredTerminal, setFilteredTerminal] = useState([]);
  const [selectedTerminal, setSelectedTerminal] = useState(null); // State to store selected Terminal data
  const [openViewTerminal, setOpenViewTerminal] = useState(false);

  const handleAllFilter = async (
    per_page,
    searchQuery,
    dateRange,
    page = 0
  ) => {
    setLoading(true);
    const instance = apiCall2({ useFormData: false });

    try {
      const response = await instance.get(GETBLOCKREQUESTTERMINAL, {
        params: {
          per_page,
          searchQuery,
          startDate: dateRange[0]?.format("YYYY-MM-DD"), // Format dates
          endDate: dateRange[1]?.format("YYYY-MM-DD"),
          page: page + 1,
        },
      });

      const sortedTerminal = response.data.data.sort(
        (a, b) => new Date(b.datecreated) - new Date(a.datecreated)
      );

      setTerminal(sortedTerminal);
      setFilteredTerminal(sortedTerminal);
      setTotalRecords(response.data.pageInfo.total);
    } catch (e) {
      const errorMessage =
        e?.response?.data?.message || "Failed to get Terminal";
      showToastError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    handleAllFilter(rowsPerPage, searchTerm, dateRange);
  }, [rowsPerPage, searchTerm, dateRange]);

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

  const handleSearch = (term) => {
    setSearchTerm(term);
    setPage(0);
    handleAllFilter(rowsPerPage, term, dateRange);
  };
  const handleDateRangeFilter = (range) => {
    setDateRange(range);
    handleAllFilter(rowsPerPage, searchTerm, range);
  };

  const handleGetAllTerminal = () => {
    handleAllFilter(rowsPerPage, searchTerm, dateRange, page);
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
      await instance.post(`${TERMINALBLOCKACCEPT}/${hostToAccept}`);
      showToastSuccess("Terminal Blocking accepted successfully");
    } catch (e) {
      const errorMessage =
        e?.response?.data?.message || "Failed to block Terminal";
      showToastError(errorMessage);
    } finally {
      setOpenConfirmAccept(false);
      setHostToAccept(null);
    }
  };
  const handleConfirmReject = async () => {
    const instance = apiCall({ useFormData: false });
    try {
      await instance.post(`${TERMINALBLOCKREJECT}/${hostToReject}`);
      showToastSuccess("Terminal Blocking rejected successfully");
    } catch (e) {
      const errorMessage =
        e?.response?.data?.message || "Failed to reject block Terminal";
      showToastError(errorMessage);
    } finally {
      setOpenConfirmReject(false);
      setHostToReject(null);
    }
  };

  const openViewModal = (data) => {
    setSelectedTerminal(data);
    setOpenViewTerminal(true);
  };

  return (
    <>
      <StyledTableSection1 style={{paddingBlock: '5px'}}>

        <h1>Block Request Terminal</h1>
        <div>
          <CustomSearchInput
            maxWidth={"300px"}
            handleOnChange={(e) => {
              handleSearch(e.target.value);
            }}
          />
        </div>
      </StyledTableSection1>
      <Box overflow="auto">
        <StyledTable style={{ width: "100%" }}>
          <TableHead>
            <TableRow>
              <TableCell align="left">SN</TableCell>
              <TableCell align="left">Merchant Name</TableCell>
              <TableCell align="left">Serial</TableCell>
              <TableCell align="left">Terminal ID</TableCell>
              <TableCell align="left">Merchant ID</TableCell>
              <TableCell align="left">Added by</TableCell>
              <TableCell align="left">Request Type</TableCell>
              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={8} align="center">
                  <CircularProgress />
                </TableCell>
              </TableRow>
            ) : Terminal.length === 0 ? (
              <TableRow>
                <TableCell colSpan={8} align="center">
                  No data to show
                </TableCell>
              </TableRow>
            ) : (
              filteredTerminal.map((Terminal, index) => (
                <TableRow key={index}>
                  <TableCell align="left">
                    {index + 1 + page * rowsPerPage}
                  </TableCell>
                  <TableCell align="left">{Terminal.merchantname}</TableCell>
                  <TableCell align="left">{Terminal.serialnumber}</TableCell>
                  <TableCell align="left">{Terminal.tid}</TableCell>
                  <TableCell align="left">{Terminal.mid}</TableCell>
                  <TableCell align="left">{Terminal.addedby}</TableCell>
                  <TableCell align="left">
                    {Terminal.blocked === verifyData.true ? (
                      <Typography  color={"green"} fontWeight={"450"} >
                        UnBlock
                      </Typography>
                    ) : (
                      <Typography color={"red"} fontWeight={"450"}>
                        Block
                      </Typography>
                    )}
                  </TableCell>
                  <TableCell
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      flexDirection: "row",
                    }}
                    align="right"
                  >
                    <IconButton onClick={() => openViewModal(Terminal)}>
                      <Visibility />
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
        isModalOpen={openViewTerminal}
        onCancel={() => setOpenViewTerminal(false)}
        children={
          <View
            terminalData={selectedTerminal}
            onClose={() => setOpenViewTerminal(false)}
            getTerminals={handleGetAllTerminal}
            type="block"
          />
        }
      />

      <Dialog
        open={openConfirmAccept}
        onClose={() => setOpenConfirmAccept(false)}
        aria-labelledby="confirm-accept-dialog"
      >
        <DialogTitle id="confirm-accept-dialog">
          Confirm Block Acceptance
        </DialogTitle>
        <DialogContent>
          Are you sure you want to accept the blocking of this terminal?
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenConfirmAccept(false)} color="primary">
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
        <DialogTitle id="confirm-reject-dialog">
          Confirm Block Rejection
        </DialogTitle>
        <DialogContent>
          Are you sure you want to block this terminal?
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
