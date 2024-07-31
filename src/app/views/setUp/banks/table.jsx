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

export default function BankTable() {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [openAddBank, setOpenAddBank] = useState(false);
  const [openEditBank, setOpenEditBank] = useState(false);
  const [bank, setBank] = useState([]);
  const [selectedBank, setSelectedBank] = useState(null); // State to store selected bank data
  const [openConfirmDelete, setOpenConfirmDelete] = useState(false); // State for delete confirmation modal
  const [bankToDelete, setBankToDelete] = useState(null); // State for the bank being deleted
  const [loading, setLoading] = useState(false); // State to handle loading

  const handleChangePage = (_, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(+event.target.value);
    setPage(0);
  };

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
          <DateRangeFilter maxWidth={"250px"} />
          <CustomSearchInput
            maxWidth={"300px"}
            handleOnChange={(e) => {
              console.log(e.target.value);
            }}
          />
          <CustomButton color={"primary"} text={"download csv"} />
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
            ) : (
              bank.map((bank, index) => (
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
          rowsPerPageOptions={[5, 10, 25]}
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
