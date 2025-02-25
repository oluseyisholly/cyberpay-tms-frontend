import { useState, useEffect } from "react";
import {
  Box,
  TableRow,
  TableBody,
  TableCell,
  TableHead,
  IconButton,
  Icon,
  TablePagination,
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
import { StyledTable } from "app/views/styles";
import { StyledTableSection1 } from "app/views/styles";
import { DELETESTOCK, GETSTOCK, UPLOADSTOCK } from "app/auth/Constants";
import apiCall2 from "app/utils/apiCall2";
import {
  showToastError,
  showToastSuccess,
} from "app/components/Toast/ToastNotification";
import { saveAs } from "file-saver";
import CustomModal from "app/components/CustomModal";
import AddStock from "./AddStock";
import apiCall from "app/utils/apiCall";
import { downloadFile } from "app/utils/utils";

export default function StockTable() {
  const [openAddStock, setOpenAddStock] = useState(false);
  const [StockToDelete, setStockToDelete] = useState(null);
  const [openConfirmDelete, setOpenConfirmDelete] = useState(false);
  const [openEditStock, setOpenEditStock] = useState(false);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(50);
  const [Stock, setStock] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [dateRange, setDateRange] = useState([dayjs(), dayjs()]);
  const [filteredStock, setFilteredStock] = useState([]);
  const [selectedStock, setSelectedStock] = useState(false);
  const [openUploadDialog, setOpenUploadDialog] = useState(false);
  const [uploadFile, setUploadFile] = useState(null);
  const [uploadLoading, setUploadLoading] = useState(false);
  const [totalrecords, setTotalRecords] = useState(0);
  const [isLoadingDownload, setIsLoadingDownload] = useState(false)

  const handleAllFilter = async (
    per_page,
    searchQuery,
    dateRange,
    page = 0
  ) => {
    setLoading(true);
    const instance = apiCall2({ useFormData: false });

    try {
      const response = await instance.get(GETSTOCK, {
        params: {
          per_page,
          searchQuery,
          startDate: dateRange[0]?.format("YYYY-MM-DD"), // Format dates
          endDate: dateRange[1]?.format("YYYY-MM-DD"),
          page: page + 1, // API might expect a 1-based index for pages
        },
      });

      const sortedStock = response.data.data.sort(
        (a, b) => new Date(b.datecreated) - new Date(a.datecreated)
      );

      setStock(sortedStock);
      setFilteredStock(sortedStock);
      setTotalRecords(response.data.pageInfo.total);
    } catch (e) {
      const errorMessage = e?.response?.data?.message || "Failed to get Stock";
      showToastError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    handleAllFilter(rowsPerPage, searchTerm, dateRange, page);
  }, [rowsPerPage, searchTerm, dateRange, page]);

  const handleSearch = (term) => {
    setSearchTerm(term);
    handleAllFilter(rowsPerPage, term, dateRange, page);
  };

  const handleDateRangeFilter = (range) => {
    setDateRange(range);
    handleAllFilter(rowsPerPage, searchTerm, range);
  };

  const handleGetAllStocks = () => {
    handleAllFilter(rowsPerPage, searchTerm, dateRange, page);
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
  const generateCSV = (Stock) => {
    const headers = ["S/N", "Id", "Name", "Key"];

    const rows = Stock.map((Stock, index) => [
      index + 1,
      Stock.id,
      Stock.name,
      Stock.component1,
    ]);

    const csvContent = [
      headers.join(","),
      ...rows.map((row) => row.join(",")),
    ].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    saveAs(blob, "Stock.csv");
  };

  const handleCloseModal = () => {
    setOpenAddStock(false);
    setOpenEditStock(false);
  };
  const handleEditTerminal = (key) => {
    setSelectedStock(key);
    setOpenEditStock(true);
  };
  const handleDeleteClick = (TerminalId) => {
    setStockToDelete(TerminalId);
    setOpenConfirmDelete(true);
  };
  const handleConfirmDelete = async () => {
    const instance = apiCall({ useFormData: false });
    try {
      await instance.delete(`${DELETESTOCK}${StockToDelete}`);
      showToastSuccess("Terminal deleted successfully, Kindly reload page");
      handleGetAllStocks();
    } catch (e) {
      const errorMessage =
        e?.response?.data?.message || "Failed to delete Terminal";
      showToastError(errorMessage);
    } finally {
      setOpenConfirmDelete(false);
      setStockToDelete(null);
    }
  };
  const handleUploadStock = async () => {
    if (!uploadFile) {
      showToastError("Please select a file to upload");
      return;
    }

    const formData = new FormData();
    formData.append("file", uploadFile);

    setUploadLoading(true);

    try {
      const instance = apiCall({ useFormData: true }); //
      await instance.post(UPLOADSTOCK, formData); //
      showToastSuccess("File uploaded successfully");
      setOpenUploadDialog(false);
      handleGetAllStocks();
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
  const handleFileChange = (event) => {
    setUploadFile(event.target.files[0]);
  };

  const handleDownload  = async () => {
    setIsLoadingDownload(true)
    await downloadFile(`${process.env.REACT_APP_BASE_URL}/templates/stock.xlsx`, 'stock_template')
    setIsLoadingDownload(false)
  }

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
            handleOnChange={(e) => {
              handleSearch(e.target.value);
            }}
          />
          {/* <CustomButton
            color={"primary"}
            text={"download csv"}
            onClick={() => generateCSV(filteredStock)}
          /> */}
        </div>
        <div>
          <CustomButton
            color={"primary"}
            text={"Download Template"}
            isLoading={isLoadingDownload}
            onClick={() => handleDownload() }
          />
          <CustomButton
            color={"primary"}
            text={"ADD Stock"}
            onClick={() => setOpenAddStock(true)}
          />
          <CustomButton
            color={"primary"}
            text={"Upload Stock"}
            onClick={handleOpenUploadDialog}
          />
        </div>
      </StyledTableSection1>
      <Box overflow="auto">
        <StyledTable style={{ width: "1400px" }}>
          <TableHead>
            <TableRow>
              <TableCell align="left">SN</TableCell>
              <TableCell align="left">Terminal Name</TableCell>
              <TableCell align="left">Serial Number</TableCell>
              <TableCell align="left">Terminal Id</TableCell>
              <TableCell align="left">Type of terminal</TableCell>
              <TableCell align="left">Manufacturer</TableCell>
              <TableCell align="left">Model</TableCell>
              <TableCell align="left">Specs</TableCell>
              <TableCell align="left">Remarks</TableCell>
              <TableCell align="left">Created at</TableCell>
              <TableCell align="left">Added by</TableCell>
              <TableCell align="left">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={20} align="center">
                  <CircularProgress />
                </TableCell>
              </TableRow>
            ) : Stock.length === 0 ? (
              <TableRow>
                <TableCell colSpan={20} align="center">
                  No data to show
                </TableCell>
              </TableRow>
            ) : (
              filteredStock.map((Stock, index) => (
                <TableRow key={index}>
                  <TableCell align="left">
                    {index + 1 + page * rowsPerPage}
                  </TableCell>
                  <TableCell align="left">{Stock.terminalname}</TableCell>
                  <TableCell align="left">{Stock.serialnumber}</TableCell>
                  <TableCell align="left">{Stock.terminalid}</TableCell>
                  <TableCell align="left">{Stock.typeofterminal}</TableCell>
                  <TableCell align="left">{Stock.manufacturer}</TableCell>
                  <TableCell align="left">{Stock.model}</TableCell>
                  <TableCell align="left">{Stock.specs}</TableCell>
                  <TableCell align="left">{Stock.remarks}</TableCell>
                  <TableCell align="left">{Stock.datecreated}</TableCell>
                  <TableCell align="left">{Stock.addedby}</TableCell>
                  <TableCell>
                    <IconButton onClick={() => handleEditTerminal(Stock)}>
                      <Icon color="primary" fontSize="medium">
                        {"edit"}
                      </Icon>
                    </IconButton>
                    <IconButton onClick={() => handleDeleteClick(Stock.id)}>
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
        isModalOpen={openAddStock}
        onCancel={handleCloseModal} // Close modal on cancel
        children={
          <AddStock
            onClose={handleCloseModal}
            handleGetAllStocks={handleGetAllStocks}
          />
        }
      />

      <CustomModal
        isModalOpen={openEditStock}
        onCancel={handleCloseModal} // Close modal on cancel
        children={
          <AddStock
            editable={true}
            StockData={selectedStock}
            onClose={handleCloseModal}
            handleGetAllStocks={handleGetAllStocks}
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
          Are you sure you want to delete this Stock?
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
        <DialogTitle>Upload Stock Document</DialogTitle>
        <DialogContent>
          <input accept=".xls,.xlsx" type="file" onChange={handleFileChange} />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseUploadDialog} color="primary">
            Cancel
          </Button>
          <Button
            onClick={handleUploadStock}
            color="primary"
            disabled={uploadLoading}
          >
            {uploadLoading ? <CircularProgress size={24} /> : "Upload"}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
