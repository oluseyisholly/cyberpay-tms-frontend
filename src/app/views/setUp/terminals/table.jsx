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
import { StyledTable } from "app/views/styles";
import { StyledTableSection1 } from "app/views/styles";
import { GETTERMINAL, DELETETERMINAL, UPLOADTERMINAL, TERMINALBLOCK, TERMINALUNBLOCK } from "app/auth/Constants";
import apiCall2 from "app/utils/apiCall2";
import apiCall from "app/utils/apiCall";
import { showToastError,showToastSuccess } from "app/components/Toast/ToastNotification";
import { saveAs } from "file-saver";
import AddTerminal from "./AddTerminal";



export default function StockTable() {
  const [openAddTerminal, setOpenAddTerminal] = useState(false);
  const [openEditTerminal, setOpenEditTerminal] = useState(false);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(50);
  const [Terminal, setTerminal] = useState([])
  const [loading, setLoading] = useState(false);
  const [selectedTerminal, setSelectedTerminal] = useState(null); // State to store selected Terminal data
  const [TerminalToDelete, setTerminalToDelete] = useState(null)
  const [openConfirmDelete, setOpenConfirmDelete] = useState(false)
  const [searchTerm, setSearchTerm] = useState("");
  const [dateRange, setDateRange] = useState([dayjs(), dayjs()]);
  const [filteredTerminal, setFilteredTerminal] = useState([]);
  const [uploadFile, setUploadFile] = useState(null);
  const [uploadLoading, setUploadLoading] = useState(false);
  const [openUploadDialog, setOpenUploadDialog] = useState(false);

  

  const [totalrecords, setTotalRecords] = useState(0);

 


 
  const handleAllFilter = async (per_page, searchQuery, dateRange, page = 0) => {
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

      const sortedTerminal =response.data.data.sort(
        (a, b) => new Date(b.datecreated) - new Date(a.datecreated)
      );
  
      setTerminal(sortedTerminal);
      setFilteredTerminal(sortedTerminal);
      setTotalRecords(response.data.pageInfo.total)


    } catch (e) {
      const errorMessage = e?.response?.data?.message || "Failed to get Terminal";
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
  const generateCSV = (Terminal) => {
    const headers = [
     "S/N",
      "Id",
      "Name",
      "Key",
    ];

    const rows = Terminal.map((Terminal,index) => [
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
      showToastSuccess( "Terminal delete request sent successfully");
       // Refresh data after deletion
    } catch (e) {
      const errorMessage = e?.response?.data?.message || "Failed to delete Terminal";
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
      const errorMessage = e?.response?.data?.message || "Failed to upload file";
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
  const handleBlockTerminal = async (terminalId) => {
    const instance = apiCall({ useFormData: false });
    try {
      await instance.post(`${TERMINALBLOCK}/${terminalId}`);
      showToastSuccess("Terminal blocked successfully");
      handleAllFilter(); // Refresh data after blocking
    } catch (e) {
      const errorMessage = e?.response?.data?.message || "Failed to block Terminal";
      showToastError(errorMessage);
    }
  };
  
  const handleUnblockTerminal = async (terminalId) => {
    const instance = apiCall({ useFormData: false });
    try {
      await instance.post(`${TERMINALUNBLOCK}/${terminalId}`);
      showToastSuccess("Terminal unblocked successfully");
      handleAllFilter(); // Refresh data after unblocking
    } catch (e) {
      const errorMessage = e?.response?.data?.message || "Failed to unblock Terminal";
      showToastError(errorMessage);
    }
  };
  
 
  return (
    <>
      <StyledTableSection1>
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
          onClick={() => generateCSV(filteredTerminal)}
        />
        </div>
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
      </StyledTableSection1>
      <Box overflow="auto">
        <StyledTable style={{width: '1800px'}}>
          <TableHead>
            <TableRow>
            <TableCell align="left">N</TableCell>
            <TableCell align="left">Merchant Name</TableCell>
              <TableCell align="left">Serial</TableCell>
              <TableCell align="left">Terminal ID</TableCell>
              <TableCell align="left">Merchant ID</TableCell>
              <TableCell align="left">Manufacturer</TableCell>
              <TableCell align="left">Model</TableCell>
              <TableCell align="left">Profile</TableCell>
              <TableCell align="left">Added</TableCell>
              <TableCell align="left">Merchant Address</TableCell>
              <TableCell align="left">Local Govt</TableCell>
              <TableCell align="left">Available</TableCell>
              <TableCell align="left">Pending Changes</TableCell>
              <TableCell align="left">Blocked</TableCell>
             
              <TableCell align="left">Block Request</TableCell>
              <TableCell align="left">Delete Request</TableCell>


              <TableCell width={"20px"}>Actions</TableCell>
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
        <TableCell align="left">{index + 1 + page * rowsPerPage}</TableCell>
        <TableCell align="left">{Terminal.merchantname}</TableCell>
        <TableCell align="left">{Terminal.serialnumber}</TableCell>
        <TableCell align="left">{Terminal.tid}</TableCell>
        <TableCell align="left">{Terminal.mid}</TableCell>
        <TableCell align="left">{Terminal.terminalmanufacturer}</TableCell>
        <TableCell align="left">{Terminal.terminalmodel}</TableCell>
        <TableCell align="left">{Terminal.profileid}</TableCell>
        <TableCell align="left">{Terminal.addedby}</TableCell>
        <TableCell align="left">{Terminal.merchantaddress}</TableCell>
        <TableCell align="left" style={{width: '200px'}}>{Terminal.lga}</TableCell>
        <TableCell align="left">
          {Terminal.ifavailable ? (
            <Typography color={"primary"} style={{ fontWeight: "bold" }}>Created</Typography>
          ) : (
            <span style={{ color: "orange", fontWeight: "bold" }}>Pending</span>
          )}
      </TableCell>
        <TableCell align="left" style={{width: '400px'}}>{Terminal.pendingchanges ? (
                  <span>Pending</span>

        ):(
          <span>No Status</span>  
        )
          }</TableCell>
          
        <TableCell align="left">{Terminal.blocked}</TableCell>
        <TableCell align="left" style={{width: '300px'}}>{Terminal.requestblock ? (
                  <span>Pending</span>

        ):(
          <span>No Status</span>  
        )
          }</TableCell>
            <TableCell align="left" style={{width: '300px'}}>{Terminal.requestdelete ? (
                  <span>Pending</span>

        ):(
          <span>No Status</span>  
        )
          }</TableCell>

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
          {/* Block/Unblock Button based on blocked status */}
          {Terminal.blocked ?  (
            <Button
              color="success"
              variant="contained"
              onClick={() => handleBlockTerminal(Terminal.id)}
            >
              Block
            </Button>
          ): (
            <Button
              color="primary"
              variant="contained"
              onClick={() => handleUnblockTerminal(Terminal.id)}
            >
              Unblock
            </Button>
          ) }
        </TableCell>
        <TableCell align="left">{Terminal.requestdelete}</TableCell>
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
        children={< AddTerminal onClose={handleCloseModal} />}
      />

      <CustomModal
        isModalOpen={openEditTerminal}
        onCancel={handleCloseModal} // Close modal on cancel
        children={< AddTerminal editable={true} TerminalData={selectedTerminal} onClose={handleCloseModal} />}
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
          <Button onClick={handleUploadTerminal} color="primary" disabled={uploadLoading}>
            {uploadLoading ? <CircularProgress size={24} /> : "Upload"}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}