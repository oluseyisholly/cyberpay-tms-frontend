import { useState, useEffect } from "react";
import {
  Box,
  TableRow,
  TableBody,
  TableCell,
  TableHead,
  IconButton,
  TablePagination,
  CircularProgress, // Import CircularProgress for loading spinner
  Icon,
} from "@mui/material";
import dayjs from "dayjs";
import DateRangeFilter from "app/components/DateRangeFilter";
import CustomSearchInput from "app/components/SearchInput";
import CustomButton from "app/components/Button";
import {
  StyledButtonWrapper,
  StyledTable,
  StyledTableSection1,
} from "app/views/styles";
import CustomModal from "app/components/CustomModal";
import AddMerchant from "./add";
import apiCall2 from "app/utils/apiCall2";
import apiCall from "app/utils/apiCall";
import {
  GETMERCHANTS,
  MERCHANTSACTIVATE,
  DELETEMERCHANTS,
  GETNIGERIANBANK,
} from "app/auth/Constants";
import {
  showToastError,
  showToastSuccess,
} from "app/components/Toast/ToastNotification";
import VisibilityIcon from "@mui/icons-material/Visibility";
import { CheckCircle, Visibility } from "@mui/icons-material";
import { errorResolver } from "app/utils/utils";
import View from "./view";
import VerificationStatus from "app/views/status";
import DialogModal from "app/components/DialogModal";

export default function MerchantTable() {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(25);
  const [openAddMerchant, setOpenAddMerchant] = useState(false);
  const [openViewMerchant, setOpenViewMerchant] = useState(false);
  const [openEditMerchant, setOpenEditMerchant] = useState(false);
  const [loading, setLoading] = useState(false);
  const [merchants, setMerchants] = useState([]);
  const [merchantData, setMerchantData] = useState({});
  const [searchTerm, setSearchTerm] = useState("");
  const [dateRange, setDateRange] = useState([dayjs(), dayjs()]);
  const [totalRecords, setTotalRecords] = useState(0);
  const [merchantToDelete, setMerchantToDelete] = useState(null);
  const [openConfirmDelete, setOpenConfirmDelete] = useState(false);
  const [banks, setBanks] = useState([]);

  // Loading state for each merchant

  const getMerchants = async (per_page, searchQuery, dateRange, page = 0) => {
    setLoading(true);
    const instance = apiCall2({ useFormData: false });
    try {
      const response = await instance.get(GETMERCHANTS, {
        params: {
          per_page,
          searchQuery,
          startDate: dateRange[0]?.format("YYYY-MM-DD"),
          endDate: dateRange[1]?.format("YYYY-MM-DD"),
          page: page + 1,
        },
      });
      const sortedMerchants = response.data.data.sort(
        (a, b) => new Date(b.datecreated) - new Date(a.datecreated)
      );

      setMerchants(sortedMerchants);
      setTotalRecords(response.data.pageInfo.total);
    } catch (e) {
      const errorMessage =
        e?.response?.data?.message || "Failed to get all merchants";
      showToastError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const getBanks = async () => {
    try {
      const instance = apiCall2({ useFormData: false });
      const response = await instance.get(GETNIGERIANBANK);
      setBanks(response?.data);
    } catch (e) {
      console.error("Failed to fetch banks:", e);
    }
  };

  useEffect(() => {
    getMerchants(rowsPerPage, searchTerm, dateRange);
  }, [rowsPerPage, searchTerm, dateRange]);

  useEffect(() => {
    getBanks();
  }, []);

  const handleSearch = (term) => {
    setSearchTerm(term);
    setPage(0);
    getMerchants(rowsPerPage, term, dateRange);
  };

  const handleGetAllMerchant = () => {
    getMerchants(rowsPerPage, searchTerm, dateRange, page);
  };

  const handleDateRangeFilter = (range) => {
    setDateRange(range);
    getMerchants(rowsPerPage, searchTerm, range);
  };

  const handleChangePage = (_, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = async (event) => {
    const newRowsPerPage = +event.target.value;
    setRowsPerPage(newRowsPerPage);
    setPage(0);
    getMerchants(newRowsPerPage, searchTerm, dateRange);
  };

  const handleCloseModal = () => {
    setOpenAddMerchant(false);
    setOpenEditMerchant(false);
  };

  const handleDeleteClick = (logoId) => {
    setMerchantToDelete(logoId);
    setOpenConfirmDelete(true);
  };

  const handleConfirmDelete = async () => {
    const instance = apiCall({ useFormData: false });
    try {
      await instance.delete(`${DELETEMERCHANTS}${merchantToDelete}`);
      showToastSuccess("Merchant deleted successfully");
      handleGetAllMerchant(); // Refresh data after deletion
    } catch (e) {
      const errorMessage =
        e?.response?.data?.message || "Failed to delete Merchant";
      showToastError(errorMessage);
    } finally {
      setOpenConfirmDelete(false);
      setMerchantToDelete(null);
    }
  };

  const openViewModal = (data) => {
    setMerchantData(data);
    setOpenViewMerchant(true);
  };

  const handleEditMerchants = (merchant) => {
    setMerchantData(merchant);
    setOpenEditMerchant(true);
  };

  return (
    <>
      <StyledTableSection1>
        {/* <DateRangeFilter
            maxWidth={"250px"}
            value={dateRange}
            handleChange={handleDateRangeFilter}
          /> */}
        <CustomSearchInput
          handleOnChange={(e) => {
            handleSearch(e.target.value);
          }}
        />
        <StyledButtonWrapper>
          <CustomButton
            color={"primary"}
            text={"Add Merchant"}
            onClick={() => setOpenAddMerchant(true)}
          />
        </StyledButtonWrapper>
        {/* <CustomButton color={"primary"} text={"download csv"} /> */}
      </StyledTableSection1>
      <Box overflow="auto">
        <StyledTable style={{ width: "1400px" }}>
          <TableHead>
            <TableRow>
              <TableCell align="left">S/N</TableCell>
              <TableCell align="left">Full Name</TableCell>
              <TableCell align="left">User Name</TableCell>
              <TableCell align="left">Email</TableCell>
              <TableCell align="left">Business Name</TableCell>
              <TableCell align="left">Merchant Id</TableCell>
              <TableCell align="left">Verfication Status</TableCell>
              <TableCell align="left">Blocked Status</TableCell>
              <TableCell align="left">Instant Settlement Status</TableCell>

              <TableCell align="left">Actions</TableCell>
              <TableCell width={"20px"}></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={40} align="center">
                  <CircularProgress />
                </TableCell>
              </TableRow>
            ) : merchants.length === 0 ? (
              <TableRow>
                <TableCell colSpan={8} align="center">
                  No data to show
                </TableCell>
              </TableRow>
            ) : (
              merchants
                .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
                .map((merchant, index) => (
                  <TableRow key={index}>
                    <TableCell align="left">{index + 1}</TableCell>
                    <TableCell align="left">{merchant.fullname}</TableCell>
                    <TableCell align="left">{merchant.username}</TableCell>
                    <TableCell align="left">{merchant.email}</TableCell>
                    <TableCell align="left">{merchant.businessname}</TableCell>
                    <TableCell align="left">{merchant.merchantid}</TableCell>
                    <TableCell align="left">
                      <VerificationStatus value={merchant.status} />{" "}
                    </TableCell>
                    <TableCell
                      sx={{ color: merchant.active ? "grey" : "green" }}
                      align="left"
                    >
                      {merchant.active ? "Inactive" : "active"}
                    </TableCell>
                    <TableCell
                      sx={{
                        color: merchant.instant_settlement ? "green" : "grey",
                      }}
                      align="left"
                    >
                      {merchant.instant_settlement ? "active" : "Inactive"}
                    </TableCell>
                    <TableCell align="left">
                      <IconButton onClick={() => openViewModal(merchant)}>
                        <Visibility />
                      </IconButton>
                      <IconButton onClick={() => handleEditMerchants(merchant)}>
                        <Icon color="primary" fontSize="medium">
                          {"edit"}
                        </Icon>
                      </IconButton>
                      <IconButton
                        onClick={() => handleDeleteClick(merchant.id)}
                      >
                        <Icon color="error" fontSize="medium">
                          {"delete"}
                        </Icon>
                      </IconButton>
                    </TableCell>
                    {/* <TableCell
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      flexDirection: "row",
                    }}
                    align="right"
                  >
                  </TableCell> */}
                    <TableCell align=""></TableCell>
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
          count={merchants.length}
          onPageChange={handleChangePage}
          rowsPerPageOptions={[25, 50, 100]}
          onRowsPerPageChange={handleChangeRowsPerPage}
          nextIconButtonProps={{ "aria-label": "Next Page" }}
          backIconButtonProps={{ "aria-label": "Previous Page" }}
        />
      </Box>

      <CustomModal
        isModalOpen={openAddMerchant}
        modalWidth={"700px"}
        onCancel={() => setOpenAddMerchant(false)}
        children={
          <AddMerchant
            onClose={handleCloseModal}
            handleGetAllMerchant={handleGetAllMerchant}
            banks={banks}
          />
        }
      />
      <CustomModal
        isModalOpen={openEditMerchant}
        modalWidth={"700px"}
        onCancel={() => setOpenEditMerchant(false)}
        children={
          <AddMerchant
            handleGetAllMerchant={handleGetAllMerchant}
            editable={true}
            onClose={handleCloseModal}
            merchantData={merchantData}
          />
        }
      />

      <CustomModal
        isModalOpen={openViewMerchant}
        onCancel={() => setOpenViewMerchant(false)}
        children={
          <View
            merchantData={merchantData}
            onClose={() => setOpenViewMerchant(false)}
            getMerchants={handleGetAllMerchant}
          />
        }
      />

      <DialogModal
        open={openConfirmDelete}
        onClose={() => setOpenConfirmDelete(false)}
        title={"Confirm Delete"}
        content={"Are you sure you want to delete this Merchant?"}
        handleCancel={() => setOpenConfirmDelete(false)}
        handleConfirmDelete={handleConfirmDelete}
      />
    </>
  );
}
