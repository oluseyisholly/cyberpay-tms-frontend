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
  DialogTitle,
  Dialog,
  DialogContent,
  DialogActions,
  Button,
} from "@mui/material";
import dayjs from "dayjs";
import CustomSearchInput from "app/components/SearchInput";
import { StyledButtonWrapper, StyledTable } from "app/views/styles";
import { StyledTableSection1 } from "app/views/styles";
import {
  DELETEISTERMINALS,
  DELETETERMINAL,
  GETINSTANTSETTLEMENTMERCHANTTERMINALS,
  GETINSTANTSETTLEMENTMERCHANTTERMINALSPERMERCHANT,
} from "app/auth/Constants";
import apiCall2 from "app/utils/apiCall2";
import apiCall from "app/utils/apiCall";
import {
  showToastError,
  showToastSuccess,
} from "app/components/Toast/ToastNotification";
// import AddTerminal from "./AddTerminal";
// import View from "./view";
import { debounceTimer } from "app/utils/utils";
import { useCallback } from "react";
import debounce from "lodash.debounce";
import { authRoles } from "app/auth/authRoles";
import useAuth from "app/hooks/useAuth";

export default function TerminalTable({ merchantId = '' }) {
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
  const [openViewTerminal, setOpenViewTerminal] = useState(false);
  const [totalrecords, setTotalRecords] = useState(0);
  const { role } = useAuth();

  const isMerchantRole = authRoles.merchantRole === role;

  const handleAllFilter = async (
    per_page,
    searchQuery,
    dateRange,
    page = 0
  ) => {
    try {
      setLoading(true);
      const instance = apiCall2({ useFormData: false });

      const endpoint = isMerchantRole
        ? GETINSTANTSETTLEMENTMERCHANTTERMINALSPERMERCHANT
        : GETINSTANTSETTLEMENTMERCHANTTERMINALS;


      const response = await instance.get(endpoint, {
        params: {
          per_page,
          searchQuery,
          // startDate: dateRange[0]?.format("YYYY-MM-DD"), // Format dates
          // endDate: dateRange[1]?.format("YYYY-MM-DD"),
          page: page + 1,
          merchantId: (!isMerchantRole && merchantId) ? merchantId : "",
        },
      });
      setTerminal(response?.data?.data?.data || []);
      setTotalRecords(response.data.data?.pageInfo.total);
    } catch (e) {
      const errorMessage =
        e?.response?.data?.message || "Failed to get Terminal";
      showToastError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    handleAllFilter(rowsPerPage, searchTerm, dateRange, page);
  }, [page, rowsPerPage, dateRange]);

  const handleSearch = (term) => {
    setSearchTerm(term);
    handleAllFilter(rowsPerPage, term, dateRange);
  };

  const debouncedSearch = useCallback(
    debounce(handleSearch, debounceTimer),
    []
  );

  const handleChangePage = (_, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = async (event) => {
    const newRowsPerPage = +event.target.value;
    setRowsPerPage(newRowsPerPage);
    // Fetch data with updated rowsPerPage
    handleAllFilter(newRowsPerPage, searchTerm, dateRange);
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
      await instance.delete(`${DELETEISTERMINALS}${TerminalToDelete}`);
      showToastSuccess("Terminal deleted successfully");
      // Refresh data after deletion

      handleAllFilter(rowsPerPage, searchTerm, dateRange, page);
    } catch (e) {
      const errorMessage =
        e?.response?.data?.message || "Failed to delete Terminal";
      showToastError(errorMessage);
    } finally {
      setOpenConfirmDelete(false);
      setTerminalToDelete(null);
    }
  };

  const openViewModal = (data) => {
    setSelectedTerminal(data);
    setOpenViewTerminal(true);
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
          {/* <CustomButton
            color={"primary"}
            text={"Upload Terminal"}
            onClick={handleOpenUploadDialog}
          /> */}
        </StyledButtonWrapper>
      </StyledTableSection1>
      <Box overflow="auto">
        <StyledTable>
          <TableHead>
            <TableRow>
              <TableCell align="left">SN</TableCell>
              <TableCell align="left">Terminal ID</TableCell>
              <TableCell align="left">Instant Settlement Merchant ID</TableCell>
              <TableCell align="left">Merchant ID</TableCell>
              <TableCell align="left">Merchant Name</TableCell>
              <TableCell align="left">Merchant Address</TableCell>
              {!isMerchantRole && <TableCell align="left"></TableCell>}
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
              Terminal.map((Terminal, index) => (
                <TableRow key={index}>
                  <TableCell align="left">
                    {index + 1 + page * rowsPerPage}
                  </TableCell>
                  <TableCell align="left">{Terminal?.tid}</TableCell>
                  <TableCell align="left">
                    {Terminal?.ISMerchantTerminal?.merchantid}
                  </TableCell>
                  <TableCell align="left">{Terminal?.mid}</TableCell>
                  <TableCell align="left">{Terminal?.merchantname}</TableCell>
                  <TableCell align="left">
                    {Terminal?.merchantaddress}
                  </TableCell>
                  {!isMerchantRole && (
                    <TableCell
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        flexDirection: "row",
                      }}
                      align="right"
                    >
                      {/* <IconButton onClick={() => handleEditTerminal(Terminal)}>
                      <Icon color="primary" fontSize="medium">
                        {"edit"}
                      </Icon>
                    </IconButton> */}
                      <IconButton
                        onClick={() =>
                          handleDeleteClick(Terminal?.ISMerchantTerminal?.id)
                        }
                      >
                        <Icon color="error" fontSize="medium">
                          {"delete"}
                        </Icon>
                      </IconButton>
                      {/* <IconButton onClick={() => openViewModal(Terminal)}>
                      <Visibility />
                    </IconButton> */}
                    </TableCell>
                  )}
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
      {/* <CustomModal
        isModalOpen={openAddTerminal}
        onCancel={handleCloseModal} // Close modal on cancel
        children={
          <AddTerminal
            onClose={handleCloseModal}
            handleTableRefresh={handleGetAllTerminal}
            profile={profile}
          />
        }
      /> */}

      {/* <CustomModal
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
      /> */}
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

      {/* <CustomModal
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
      /> */}
    </>
  );
}
