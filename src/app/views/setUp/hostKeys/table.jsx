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
  CircularProgress
} from "@mui/material";
import DateRangeFilter from "app/components/DateRangeFilter";
import CustomSearchInput from "app/components/SearchInput";
import CustomButton from "app/components/Button";
import { StyledTable, StyledTableSection1 } from "app/views/styles";
import CustomModal from "app/components/CustomModal";
import AddHostKeys from "./addHostKeys";
import { GETKEYS, DELETEKEY } from "app/auth/Constants";
import { showToastError, showToastSuccess } from "app/components/Toast/ToastNotification";
import apiCall2 from "app/utils/apiCall2";
import apiCall from "app/utils/apiCall";



export default function HostKeysTable() {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [openAddHostKeys, setOpenAddHostKeys] = useState(false);
  const [openEditHostKeys, setOpenEditHostKeys] = useState(false);
  const [hostKeys, setHostKeys] = useState([])
  const [loading, setLoading] = useState(false);
  const [selectedHostKeys, setSelectedHostKeys] = useState(null); // State to store selected keys data
  const [hostKeysToDelete, setHostKeysToDelete] = useState(null)
  const [openConfirmDelete, setOpenConfirmDelete] = useState(false)
  const handleChangePage = (_, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(+event.target.value);
    setPage(0);
  };
  const getHostKeys = async () => {
    setLoading(true); // Start loading
    const instance = apiCall2({ useFormData: false });
    try {
      const response = await instance.get(GETKEYS);
      setHostKeys(response.data.data);
    } catch (e) {
      const errorMessage = e?.response?.data?.message || "Failed to get all keyss";
      showToastError(errorMessage);
    } finally {
      setLoading(false); // End loading
    }
  };
  useEffect(() => {
    getHostKeys();
  }, []);
  const handleCloseModal = () => {
    setOpenAddHostKeys(false);
    setOpenEditHostKeys(false);
    getHostKeys();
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
      const errorMessage = e?.response?.data?.message || "Failed to delete keys";
      showToastError(errorMessage);
    } finally {
      setOpenConfirmDelete(false);
      setHostKeysToDelete(null);
    }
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
          text={"ADD HOST KEYS"}
          onClick={() => setOpenAddHostKeys(true)}
        />
      </StyledTableSection1>
      <Box overflow="auto">
        <StyledTable>
          <TableHead>
            <TableRow>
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
              <TableCell colSpan={4} align="center">
                No data to show
              </TableCell>
            </TableRow>
            ) : (
            hostKeys
              .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
              .map((hostKey, index) => (
                <TableRow key={index}>
                  <TableCell align="left">{hostKey.id}</TableCell>
                  <TableCell align="left">{hostKey.name}</TableCell>
                  <TableCell align="left">{hostKey.key}</TableCell>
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
                    <IconButton onClick={()=> handleDeleteClick(hostKey.id)}>
                      <Icon color="error" fontSize="medium">
                        {"delete"}
                      </Icon>
                    </IconButton>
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
          count={hostKeys.length}
          onPageChange={handleChangePage}
          rowsPerPageOptions={[5, 10, 25]}
          onRowsPerPageChange={handleChangeRowsPerPage}
          nextIconButtonProps={{ "aria-label": "Next Page" }}
          backIconButtonProps={{ "aria-label": "Previous Page" }}
        />
      </Box>
      <CustomModal
        isModalOpen={openAddHostKeys}
        onCancel={handleCloseModal} // Close modal on cancel
        children={<AddHostKeys onClose={handleCloseModal} />}
      />

      <CustomModal
        isModalOpen={openEditHostKeys}
        onCancel={handleCloseModal} // Close modal on cancel
        children={<AddHostKeys editable={true} hostkeyData={selectedHostKeys} onClose={handleCloseModal} />}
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