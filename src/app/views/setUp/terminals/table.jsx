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
  Typography,
} from "@mui/material";
import dayjs from "dayjs";
import DateRangeFilter from "app/components/DateRangeFilter";
import CustomSearchInput from "app/components/SearchInput";
import CustomButton from "app/components/Button";
import CustomModal from "app/components/CustomModal";
import { StyledButtonWrapper, StyledTable } from "app/views/styles";
import { StyledTableSection1 } from "app/views/styles";
import {
  GETTERMINAL,
  DELETETERMINAL,
  UPLOADTERMINAL,
  GETPROFILE,
  GETTERMINALREPORT,
} from "app/auth/Constants";
import apiCall2 from "app/utils/apiCall2";
import apiCall from "app/utils/apiCall";
import {
  showToastError,
  showToastSuccess,
} from "app/components/Toast/ToastNotification";
import { saveAs } from "file-saver";
import AddTerminal from "./AddTerminal";
import View from "./view";
import { Visibility } from "@mui/icons-material";
import { verifyData } from "app/utils/constant";
import { debounceTimer, downloadFile } from "app/utils/utils";
import { useCallback } from "react";
import debounce from "lodash.debounce";

export default function StockTable() {
  const [openAddTerminal, setOpenAddTerminal] = useState(false);
  const [openEditTerminal, setOpenEditTerminal] = useState(false);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(50);
  const [Terminal, setTerminal] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedTerminal, setSelectedTerminal] = useState(null); // State to store selected Terminal data
  const [TerminalToDelete, setTerminalToDelete] = useState(null);
  const [openConfirmDelete, setOpenConfirmDelete] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [dateRange, setDateRange] = useState([dayjs(), dayjs()]);
  const [filteredTerminal, setFilteredTerminal] = useState([]);
  const [uploadFile, setUploadFile] = useState(null);
  const [uploadLoading, setUploadLoading] = useState(false);
  const [openUploadDialog, setOpenUploadDialog] = useState(false);
  const [openViewTerminal, setOpenViewTerminal] = useState(false);
  const [profile, setProfile] = useState([]);
  const [totalrecords, setTotalRecords] = useState(0);
  const [isLoadingDownload, setIsLoadingDownload] = useState(false);
  const [isLoadingDownloadCSV, setIsLoadingDownloadCSV] = useState(false);

  const GetProfile = async () => {
    const instance = apiCall2({ useFormData: false });

    try {
      const response = await instance.get(GETPROFILE);

      const data = response.data.data.sort(
        (a, b) => new Date(b.date_trans) - new Date(a.date_trans)
      );

      setProfile(data);
    } catch (e) {
      console.log(e);
    } finally {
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
      const response = await instance.get(GETTERMINAL, {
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
    GetProfile();
  }, []);

  useEffect(() => {
    handleAllFilter(rowsPerPage, searchTerm, dateRange, page);
  }, [page, rowsPerPage, dateRange]);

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

  const handleGetAllTerminal = () => {
    handleAllFilter(rowsPerPage, searchTerm, dateRange, page);
  };

  const handleChangePage = (_, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = async (event) => {
    const newRowsPerPage = +event.target.value;
    setRowsPerPage(newRowsPerPage);

    // Fetch data with updated rowsPerPage
    handleAllFilter(newRowsPerPage, searchTerm, dateRange);
  };
  const generateCSV = (Terminal) => {
    const headers = ["S/N", "Id", "Name", "Key"];

    const rows = Terminal.map((Terminal, index) => [
      index + 1,
      Terminal.id,
      Terminal.name,
      Terminal.component1,
    ]);

    const csvContent = [
      headers.join(","),
      ...rows.map((row) => row.join(",")),
    ].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    saveAs(blob, "Terminal.csv");
  };
  const handleCloseModal = () => {
    setOpenAddTerminal(false);
    setOpenEditTerminal(false);
  };

  const handleEditTerminal = (key) => {
    setSelectedTerminal(key);
    setOpenEditTerminal(true);
  };

  const handleDeleteClick = (TerminalId) => {
    setTerminalToDelete(TerminalId);
    setOpenConfirmDelete(true);
  };

  const handleConfirmDelete = async () => {
    const instance = apiCall({ useFormData: false });
    try {
      await instance.delete(`${DELETETERMINAL}${TerminalToDelete}`);
      showToastSuccess("Terminal delete request sent successfully");
      // Refresh data after deletion
    } catch (e) {
      const errorMessage =
        e?.response?.data?.message || "Failed to delete Terminal";
      showToastError(errorMessage);
    } finally {
      setOpenConfirmDelete(false);
      setTerminalToDelete(null);
    }
  };

  const handleFileChange = (event) => {
    setUploadFile(event.target.files[0]);
  };

  const handleUploadTerminal = async () => {
    if (!uploadFile) {
      showToastError("Please select a file to upload");
      return;
    }

    const formData = new FormData();
    formData.append("file", uploadFile);

    setUploadLoading(true);

    try {
      const instance = apiCall({ useFormData: true }); //
      await instance.post(UPLOADTERMINAL, formData); //
      showToastSuccess("File uploaded successfully");
      setOpenUploadDialog(false);
    } catch (e) {
      const errorMessage =
        e?.response?.data?.message || "Failed to upload file";
      showToastError(errorMessage);
    } finally {
      setUploadLoading(false);
    }
  };

  const handleOpenUploadDialog = () => {
    setOpenUploadDialog(true);
  };

  const handleCloseUploadDialog = () => {
    setOpenUploadDialog(false);
    setUploadFile(null);
  };

  const openViewModal = (data) => {
    setSelectedTerminal(data);
    setOpenViewTerminal(true);
  };

  const handleDownload = async () => {
    setIsLoadingDownload(true);
    await downloadFile(
      `${process.env.REACT_APP_BASE_URL}/templates/terminal.xlsx`,
      "terminal_template"
    );
    setIsLoadingDownload(false);
  };

  const HandleDownloadCSV = async () => {
    try {
      setIsLoadingDownloadCSV(true);
      const instance = apiCall2({ useFormData: false });

      const response = await instance.get(GETTERMINALREPORT, {
        params: {
          searchQuery: searchTerm,
        },
        responseType: "blob", // Set responseType to blob to handle binary data (CSV)
      });

      const blob = new Blob([response.data], {
        type: response.headers["content-type"],
      });
      const url = window.URL.createObjectURL(blob);

      // Download the file with a relevant filename
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute(
        "download",
        `terminals_${new Date().toISOString()}.csv`
      );

      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (error) {
      showToastError("Failed to download the CSV file");
    }
    setIsLoadingDownloadCSV(false);
  };

  return (
    <>
      <StyledTableSection1>
        <CustomSearchInput
          maxWidth={"300px"}
          handleOnChange={(e) => {
            debouncedSearch(e.target.value);
          }}
        />
        <StyledButtonWrapper>
         
          <CustomButton
            color={"primary"}
            text={"ADD Terminal"}
            onClick={() => setOpenAddTerminal(true)}
          />
          <CustomButton
            color={"primary"}
            text={"Upload Terminal"}
            onClick={handleOpenUploadDialog}
          />
           <CustomButton
            color={"primary"}
            text={"Download Template"}
            isLoading={isLoadingDownload}
            onClick={() => handleDownload()}
          />
          <CustomButton
            color={"primary"}
            text={"download CSV"}
            onClick={HandleDownloadCSV}
            isLoading={isLoadingDownloadCSV}
          />
        </StyledButtonWrapper>
      </StyledTableSection1>
      <Box overflow="auto">
        <StyledTable style={{ minWidth: "1300px" }}>
          <TableHead>
            <TableRow>
              <TableCell align="left">SN</TableCell>
              <TableCell align="left">Merchant Name</TableCell>
              <TableCell align="left">Serial</TableCell>
              <TableCell align="left">Terminal ID</TableCell>
              <TableCell align="left">Merchant ID</TableCell>
              <TableCell align="left">Verification Status</TableCell>
              <TableCell align="left">Change Status</TableCell>
              <TableCell align="left">Block Request</TableCell>
              <TableCell align="left">Blocked</TableCell>
              <TableCell align="left">Delete Status</TableCell>

              <TableCell>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={20} align="center">
                  <CircularProgress />
                </TableCell>
              </TableRow>
            ) : Terminal.length === 0 ? (
              <TableRow>
                <TableCell colSpan={20} align="center">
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
                  <TableCell align="left">
                    {Terminal.ifavailable == verifyData.true ? (
                      <Typography color={"green"} fontWeight={"450"}>
                        accepted
                      </Typography>
                    ) : (
                      <span style={{ color: "#c1c124", fontWeight: "450" }}>
                        Pending
                      </span>
                    )}
                  </TableCell>
                  <TableCell align="left">
                    {resolveStatus(Terminal?.pendingchanges)}
                  </TableCell>
                  <TableCell align="left">
                    {resolveStatus(Terminal?.requestblock)}
                  </TableCell>
                  <TableCell align="left">
                    {Terminal.blocked === verifyData.true ? (
                      <Typography color={"red"} fontWeight={"450"}>
                        {Terminal.blocked}
                      </Typography>
                    ) : (
                      <Typography color={"grey"} fontWeight={"300"}>
                        {Terminal.blocked}
                      </Typography>
                    )}
                  </TableCell>

                  <TableCell align="left">
                    {resolveStatus(Terminal?.requestdelete)}
                  </TableCell>
                  <TableCell
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      flexDirection: "row",
                    }}
                    align="right"
                  >
                    <IconButton onClick={() => handleEditTerminal(Terminal)}>
                      <Icon color="primary" fontSize="medium">
                        {"edit"}
                      </Icon>
                    </IconButton>
                    <IconButton onClick={() => handleDeleteClick(Terminal.id)}>
                      <Icon color="error" fontSize="medium">
                        {"delete"}
                      </Icon>
                    </IconButton>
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
        isModalOpen={openAddTerminal}
        onCancel={handleCloseModal} // Close modal on cancel
        children={
          <AddTerminal
            onClose={handleCloseModal}
            handleTableRefresh={handleGetAllTerminal}
            profile={profile}
          />
        }
      />

      <CustomModal
        isModalOpen={openEditTerminal}
        onCancel={handleCloseModal} // Close modal on cancel
        children={
          <AddTerminal
            editable={true}
            TerminalData={selectedTerminal}
            handleTableRefresh={handleGetAllTerminal}
            onClose={handleCloseModal}
            profile={profile}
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
          Are you sure you want to delete this Terminal?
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
      <Dialog open={openUploadDialog} onClose={handleCloseUploadDialog}>
        <DialogTitle>Upload Terminal Document</DialogTitle>
        <DialogContent>
          <input type="file" onChange={handleFileChange} />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseUploadDialog} color="primary">
            Cancel
          </Button>
          <Button
            onClick={handleUploadTerminal}
            color="primary"
            disabled={uploadLoading}
          >
            {uploadLoading ? <CircularProgress size={24} /> : "Upload"}
          </Button>
        </DialogActions>
      </Dialog>

      <CustomModal
        isModalOpen={openViewTerminal}
        onCancel={() => setOpenViewTerminal(false)}
        children={
          <View
            terminalData={selectedTerminal}
            onClose={() => setOpenViewTerminal(false)}
            getTerminals={handleGetAllTerminal}
            profile={profile}
          />
        }
      />
    </>
  );
}

const resolveStatus = (status) => {
  return status ? (
    <span style={{ color: "#c1c124", fontWeight: "450" }}>Pending</span>
  ) : (
    <span style={{ color: "grey" }}>No Status</span>
  );
};
