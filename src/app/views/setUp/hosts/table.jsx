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
  Button
} from "@mui/material";
import DateRangeFilter from "app/components/DateRangeFilter";
import CustomSearchInput from "app/components/SearchInput";
import CustomButton from "app/components/Button";
import { StyledTable, StyledTableSection1 } from "app/views/styles";
import AddHosts from "./addHosts";
import CustomModal from "app/components/CustomModal";
import apiCall2 from "app/utils/apiCall2";
import apiCall from "app/utils/apiCall";
import { showToastError, showToastSuccess } from "app/components/Toast/ToastNotification";
import { GETHOST, DELETEHOST } from "app/auth/Constants";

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
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [openAddHosts, setOpenAddHosts] = useState(false);
  const [openEditHosts, setOpenEditHosts] = useState(false);
  const [hosts, setHosts]= useState([])
  const [selectedHost, setSelectedHost] = useState(null); // State to store selected host data
const [hostToDelete, setHostToDelete] = useState(null)
const [openConfirmDelete, setOpenConfirmDelete] = useState(false)
  const [loading, setLoading] = useState(false)
  const handleChangePage = (_, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(+event.target.value);
    setPage(0);
  };
  const getHosts = async () => {
    setLoading(true); // Start loading
    const instance = apiCall2({ useFormData: false });
    try {
      const response = await instance.get(GETHOST);
      setHosts(response.data.data);
    } catch (e) {
      const errorMessage = e?.response?.data?.message || "Failed to get all hosts";
      showToastError(errorMessage);
    } finally {
      setLoading(false); // End loading
    }
  };
  useEffect(() => {
    getHosts();
  }, []);
  const handleCloseModal = () => {
    setOpenAddHosts(false);
    setOpenEditHosts(false);
    getHosts();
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
      getHosts(); // Refresh data after deletion
    } catch (e) {
      const errorMessage = e?.response?.data?.message || "Failed to delete hosts";
      showToastError(errorMessage);
    } finally {
      setOpenConfirmDelete(false);
      setHostToDelete(null);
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
          text={"ADD HOSTS"}
          onClick={() => setOpenAddHosts(true)}
        />
      </StyledTableSection1>
      <Box overflow="auto">
        <StyledTable>
          <TableHead>
            <TableRow>
            <TableCell align="left">S/N</TableCell>
              <TableCell align="left">Id</TableCell>
              <TableCell align="left">Name</TableCell>
              <TableCell align="left">Ip</TableCell>
              <TableCell align="left">port</TableCell>
              <TableCell align="left">ssl</TableCell>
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
              hosts.slice(
                page * rowsPerPage,
                page * rowsPerPage + rowsPerPage
              ).map((Host, index) => (
                <TableRow key={index}>
                  <TableCell align="left">{index + 1}</TableCell>
                  <TableCell align="left">{Host.id}</TableCell>
                  <TableCell align="left">{Host.name}</TableCell>
                  <TableCell align="left">{Host.ip}</TableCell>
                  <TableCell align="left">{Host.port}</TableCell>
                  <TableCell align="left">{String(Host.ssl)}</TableCell> {/* Ensure SSL is displayed as a string */}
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
            ) 
            }
          </TableBody>
        </StyledTable>

        <TablePagination
          sx={{ px: 2 }}
          page={page}
          component="div"
          rowsPerPage={rowsPerPage}
          count={hosts.length}
          onPageChange={handleChangePage}
          rowsPerPageOptions={[5, 10, 25]}
          onRowsPerPageChange={handleChangeRowsPerPage}
          nextIconButtonProps={{ "aria-label": "Next Page" }}
          backIconButtonProps={{ "aria-label": "Previous Page" }}
        />
      </Box>
      <CustomModal
        isModalOpen={openAddHosts}
        onCancel={handleCloseModal} // Close modal on cancel
        children={<AddHosts onClose={handleCloseModal} />}
      />

      <CustomModal
        isModalOpen={openEditHosts}
        onCancel={handleCloseModal} // Close modal on cancel
        children={<AddHosts editable={true} hostData={selectedHost} onClose={handleCloseModal} />}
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
