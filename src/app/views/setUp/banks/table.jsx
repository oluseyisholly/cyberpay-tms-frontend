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
import DateRangeFilter from "app/components/DateRangeFilter";
import CustomSearchInput from "app/components/SearchInput";
import CustomButton from "app/components/Button";
import { StyledTable, StyledTableSection1 } from "app/views/styles";
import CustomModal from "app/components/CustomModal";
import AddBank from "./addBank";
import apiCall2 from "app/utils/apiCall2";
import apiCall from "app/utils/apiCall";
import { GETBANK, DELETEBANK } from "app/auth/Constants";
import { showToastError, showToastSuccess } from "app/components/Toast/ToastNotification";
import { saveAs } from "file-saver";


export default function BankTable() {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(50);
  const [openAddBank, setOpenAddBank] = useState(false);
  const [openEditBank, setOpenEditBank] = useState(false);
  const [bank, setBank] = useState([]);
  const [selectedBank, setSelectedBank] = useState(null); // 
  const [openConfirmDelete, setOpenConfirmDelete] = useState(false); 
  const [bankToDelete, setBankToDelete] = useState(null); // 
  const [loading, setLoading] = useState(false); 
  const [filteredBanks, setFilteredBanks] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [dateRange, setDateRange] = useState([null, null]);

 

  const getBanks = async () => {
    setLoading(true); // Start loading
    const instance = apiCall2({ useFormData: false });
    try {
      const response = await instance.get(GETBANK);
      setBank(response.data.data);
    } catch (e) {
      const errorMessage = e?.response?.data?.message || "Failed to get all banks";
      showToastError(errorMessage);
    } finally {
      setLoading(false); // End loading
    }
  };

  useEffect(() => {
    getBanks();
  }, []);
  const handleAllFilter = async (page_size, searchQuery, dateRange) => {
    setLoading(true);
    const instance = apiCall2({ useFormData: false });

    try {
      const response = await instance.get(GETBANK, {
        params: {
          page_size,
          searchQuery,
          startDate: dateRange[0]?.format("YYYY-MM-DD"), // Format dates
          endDate: dateRange[1]?.format("YYYY-MM-DD"),
        },
      });

      const sortedBanks = response.data.data.sort(
        (a, b) => new Date(b.datecreated) - new Date(a.datecreated)
      );

      setBank(sortedBanks);
      setFilteredBanks(sortedBanks);
    } catch (e) {
      const errorMessage =
        e?.response?.data?.message || "Failed to get banks";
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

 

  const generateCSV = (banks) => {
    const headers = [
      "S/N",
      "Id",
      "Name",
      "Code",
    ];

    const rows = banks.map((bank, index) => [
      index + 1,
      bank.id,
      bank.name,
      bank.code,
    ]);

    const csvContent = [
      headers.join(","),
      ...rows.map((row) => row.join(",")),
    ].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    saveAs(blob, "banks.csv");
  };


  const handleEditBank = (bank) => {
    setSelectedBank(bank);
    setOpenEditBank(true);
  };

  const handleDeleteClick = (bankId) => {
    setBankToDelete(bankId);
    setOpenConfirmDelete(true);
  };

  const handleConfirmDelete = async () => {
    const instance = apiCall({ useFormData: false });
    try {
      await instance.delete(`${DELETEBANK}${bankToDelete}`);
      showToastSuccess("Bank deleted successfully");
      getBanks(); // Refresh data after deletion
    } catch (e) {
      const errorMessage = e?.response?.data?.message || "Failed to delete bank";
      showToastError(errorMessage);
    } finally {
      setOpenConfirmDelete(false);
      setBankToDelete(null);
    }
  };

  const handleCloseModal = () => {
    setOpenAddBank(false);
    setOpenEditBank(false);
    getBanks();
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
          value={searchTerm}
          handleOnChange={(e) => handleSearch(e.target.value)} // Handle search input change
        />
        <CustomButton
          color={"primary"}
          text={"download csv"}
          onClick={() => generateCSV(filteredBanks)}
        />
        </div>

        <CustomButton
          color={"primary"}
          text={"ADD BANK"}
          onClick={() => setOpenAddBank(true)}
        />
      </StyledTableSection1>
      <Box overflow="auto">
        <StyledTable>
          <TableHead>
            <TableRow>
              <TableCell align="left">Id</TableCell>
              <TableCell align="left">Name</TableCell>
              <TableCell align="left">Code</TableCell>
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
            ) : bank.length === 0 ? (
              <TableRow>
                <TableCell colSpan={4} align="center">
                  No data to show
                </TableCell>
              </TableRow>
              ) :
             (
              filteredBanks
              .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((bank, index) => (
                <TableRow key={index}>
                  <TableCell align="left">{bank.id}</TableCell>
                  <TableCell align="left">{bank.name}</TableCell>
                  <TableCell align="left">{bank.code}</TableCell>
                  <TableCell
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      flexDirection: "row",
                    }}
                    align="right"
                  >
                    <IconButton onClick={() => handleEditBank(bank)}>
                      <Icon color="primary" fontSize="medium">
                        {"edit"}
                      </Icon>
                    </IconButton>
                    <IconButton onClick={() => handleDeleteClick(bank.id)}>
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
          count={bank.length}
          onPageChange={handleChangePage}
          rowsPerPageOptions={[25,50,100]}
          onRowsPerPageChange={handleChangeRowsPerPage}
          nextIconButtonProps={{ "aria-label": "Next Page" }}
          backIconButtonProps={{ "aria-label": "Previous Page" }}
        />
      </Box>
      <CustomModal
        isModalOpen={openAddBank}
        onCancel={handleCloseModal} // Close modal on cancel
        children={<AddBank onClose={handleCloseModal} />}
      />

      <CustomModal
        isModalOpen={openEditBank}
        onCancel={handleCloseModal} // Close modal on cancel
        children={<AddBank editable={true} bankData={selectedBank} onClose={handleCloseModal} />}
      />

      {/* Confirmation Dialog for Deletion */}
      <Dialog
        open={openConfirmDelete}
        onClose={() => setOpenConfirmDelete(false)}
        aria-labelledby="confirm-delete-dialog"
      >
        <DialogTitle id="confirm-delete-dialog">Confirm Delete</DialogTitle>
        <DialogContent>
          Are you sure you want to delete this bank?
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
