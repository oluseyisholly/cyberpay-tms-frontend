import { useState, useEffect, useCallback } from "react";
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
  DialogContent,
  DialogTitle,
  CircularProgress,
  Button,
} from "@mui/material";
import dayjs from "dayjs";
import DateRangeFilter from "app/components/DateRangeFilter";
import CustomSearchInput from "app/components/SearchInput";
import CustomButton from "app/components/Button";
import CustomModal from "app/components/CustomModal";
import {
  StyledButtonWrapper,
  StyledTable,
  StyledTableSection1,
} from "app/views/styles";
import apiCall2 from "app/utils/apiCall2";
import apiCall from "app/utils/apiCall";
import {
  CREATEPROFILE,
  EDITPROFILE,
  GETBANK,
  GETCOMMS,
  GETCURRENCY,
  GETRECEIPT,
  GETCALLHOME,
  GETLOGO,
  GETKEYS,
  GETHOST,
  GETPROFILE,
  DELETEPROFILE,
} from "app/auth/Constants";
import {
  showToastError,
  showToastSuccess,
} from "app/components/Toast/ToastNotification";
import AddProfile from "./add";
import { mapOptions } from "app/utils/utils";
import { debounce } from "lodash";
import { debounceTimer } from "app/utils/utils";

export default function ProfileTable() {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(25);
  const [searchTerm, setSearchTerm] = useState("");
  const [dateRange, setDateRange] = useState("");
  const [loading, setLoading] = useState(false);
  const [Profile, setProfile] = useState([]);
  const [filteredProfile, setFilteredProfile] = useState([]);
  const [ProfileToDelete, setProfileToDelete] = useState(null);
  const [openConfirmDelete, setOpenConfirmDelete] = useState(false);
  const [openAddProfile, setOpenAddProfile] = useState(false);
  const [openEditProfile, setOpenEditProfile] = useState(false);
  const [selectedProfile, setSelectedProfile] = useState(null);
  const [totalrecords, setTotalRecords] = useState(0);

  const [currency, setCurrency] = useState([]);
  const [bank, setBank] = useState([]);
  const [comms, setComms] = useState([]);
  const [receipts, setReceipts] = useState([]);
  const [logos, setLogos] = useState([]);
  const [CallHome, setCallHome] = useState([]);
  const [hosts, setHosts] = useState([]);
  const [hostKeys, setHostKeys] = useState([]);

  const GetCurrency = async () => {
    setLoading(true);
    const instance = apiCall2({ useFormData: false });

    try {
      const response = await instance.get(GETCURRENCY);

      const sortedCurrency = response.data.data.sort(
        (a, b) => new Date(b.date_trans) - new Date(a.date_trans)
      );

      setCurrency(sortedCurrency);
    } catch (e) {
      // const errorMessage =
      //   e?.response?.data?.message || "Failed to get all Profile";
      // showToastError(errorMessage);
    } finally {
      setLoading(false);
    }
  };
  const GetComms = async () => {
    setLoading(true);
    const instance = apiCall2({ useFormData: false });

    try {
      const response = await instance.get(GETCOMMS);

      const sortedCurrency = response.data.data.sort(
        (a, b) => new Date(b.date_trans) - new Date(a.date_trans)
      );

      setComms(sortedCurrency);
    } catch (e) {
      // const errorMessage =
      //   e?.response?.data?.message || "Failed to get all Profile";
      // showToastError(errorMessage);
    } finally {
      setLoading(false);
    }
  };
  const GetBanks = async () => {
    setLoading(true);
    const instance = apiCall2({ useFormData: false });

    try {
      const response = await instance.get(GETBANK);

      setBank(response?.data?.data);
    } catch (e) {
      // const errorMessage =
      //   e?.response?.data?.message || "Failed to get all Profile";
      // showToastError(errorMessage);
    } finally {
      setLoading(false);
    }
  };
  const GetReceipts = async () => {
    setLoading(true);
    const instance = apiCall2({ useFormData: false });

    try {
      const response = await instance.get(GETRECEIPT);

      const sortedCurrency = response.data.data.sort(
        (a, b) => new Date(b.date_trans) - new Date(a.date_trans)
      );
      setReceipts(sortedCurrency);
    } catch (e) {
      // const errorMessage =
      //   e?.response?.data?.message || "Failed to get all Profile";
      // showToastError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const GetCallHome = async () => {
    setLoading(true);
    const instance = apiCall2({ useFormData: false });

    try {
      const response = await instance.get(GETCALLHOME);

      const sortedCurrency = response.data.data.sort(
        (a, b) => new Date(b.date_trans) - new Date(a.date_trans)
      );
      setCallHome(sortedCurrency);
    } catch (e) {
      // const errorMessage =
      //   e?.response?.data?.message || "Failed to get all Profile";
      // showToastError(errorMessage);
    } finally {
      setLoading(false);
    }
  };
  const GetHosts = async () => {
    setLoading(true);
    const instance = apiCall2({ useFormData: false });

    try {
      const response = await instance.get(GETHOST);

      const sortedCurrency = response.data.data.sort(
        (a, b) => new Date(b.date_trans) - new Date(a.date_trans)
      );
      setHosts(sortedCurrency);
    } catch (e) {
      // const errorMessage =
      //   e?.response?.data?.message || "Failed to get all Profile";
      // showToastError(errorMessage);
    } finally {
      setLoading(false);
    }
  };
  const GetHostKeys = async () => {
    setLoading(true);
    const instance = apiCall2({ useFormData: false });

    try {
      const response = await instance.get(GETKEYS);

      const sortedCurrency = response.data.data.sort(
        (a, b) => new Date(b.date_trans) - new Date(a.date_trans)
      );
      setHostKeys(sortedCurrency);
    } catch (e) {
      // const errorMessage =
      //   e?.response?.data?.message || "Failed to get all Profile";
      // showToastError(errorMessage);
    } finally {
      setLoading(false);
    }
  };
  const GetLogo = async () => {
    setLoading(true);
    const instance = apiCall2({ useFormData: false });

    try {
      const response = await instance.get(GETLOGO);

      const sortedCurrency = response.data.data.sort(
        (a, b) => new Date(b.date_trans) - new Date(a.date_trans)
      );
      setLogos(sortedCurrency);
    } catch (e) {
      // const errorMessage =
      //   e?.response?.data?.message || "Failed to get all Profile";
      // showToastError(errorMessage);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    GetCurrency();
    GetComms();
    GetBanks();
    GetReceipts();
    GetCallHome();
    GetLogo();
    GetHosts();
    GetHostKeys();
  }, []);

  const options = {
    currencyOptions: mapOptions(currency, "abbreviation", "id"),
    BankOptions: mapOptions(bank, "name", "id"),
    CommsOptions: mapOptions(comms, "name", "id"),
    CallHomeOptions: mapOptions(CallHome, "name", "id"),
    ReceiptOptions: mapOptions(receipts, "name", "id"),
    LogoOptions: mapOptions(logos, "bankname", "id"),
    BLogoOptions: mapOptions(logos, "bankname", "id"),
    HostsOptions: mapOptions(hosts, "name", "id"),
    Hosts2Options: mapOptions(hosts, "name", "id"),
    HostKeysOptions: mapOptions(hostKeys, "name", "id"),
  };

  const handleRefresh = async () => {
    setLoading(true);
    const instance = apiCall2({ useFormData: false });

    try {
      const response = await instance.get(GETPROFILE);

      const sortedProfile = response.data.data.sort(
        (a, b) => new Date(b.date_trans) - new Date(a.date_trans)
      );

      setProfile(sortedProfile);
      setFilteredProfile(sortedProfile);
      setTotalRecords(response.data.pageInfo.total);
    } catch (e) {
      const errorMessage =
        e?.response?.data?.message || "Failed to get all Profile";
      showToastError(errorMessage);
    } finally {
      setLoading(false);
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
      const response = await instance.get(GETPROFILE, {
        params: {
          per_page,
          searchQuery,
          startDate: dateRange[0]?.format("YYYY-MM-DD"), // Format dates
          endDate: dateRange[1]?.format("YYYY-MM-DD"),
          page: page + 1, // API might expect a 1-based index for pages
        },
      });

      const sortedProfile = response.data.data.sort(
        (a, b) => new Date(b.date_trans) - new Date(a.date_trans)
      );

      setProfile(sortedProfile);
      setFilteredProfile(sortedProfile);
      setTotalRecords(response.data.pageInfo.total);
    } catch (e) {
      const errorMessage =
        e?.response?.data?.message || "Failed to get all Profile";
      showToastError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  // useEffect(() => {
  //   handleRefresh();
  // }, []);

  useEffect(() => {
    handleAllFilter(rowsPerPage, searchTerm, dateRange, page);
  }, [page, rowsPerPage, searchTerm, dateRange]);

  const handleTableRefresh = () => {
    handleAllFilter(rowsPerPage, searchTerm, dateRange, page);
  };

  const handleChangePage = async (_, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = async (event) => {
    const newRowsPerPage = +event.target.value;
    setRowsPerPage(newRowsPerPage);
    setPage(0);
  };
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
    handleAllFilter(rowsPerPage, searchTerm, range, page);
  };
  const handleDeleteClick = (hostId) => {
    setProfileToDelete(hostId);
    setOpenConfirmDelete(true);
  };
  const handleConfirmDelete = async () => {
    const instance = apiCall({ useFormData: false });
    try {
      await instance.delete(`${DELETEPROFILE}${ProfileToDelete}`);
      showToastSuccess("Profile deleted successfully");
      handleRefresh();
    } catch (e) {
      const errorMessage =
        e?.response?.data?.message || "Failed to delete Profiles";
      showToastError(errorMessage);
    } finally {
      setOpenConfirmDelete(false);
      setProfileToDelete(null);
    }
  };
  const handleEditProfile = (key) => {
    setSelectedProfile(key);
    setOpenEditProfile(true);
  };
  const handleCloseModal = () => {
    setOpenAddProfile(false);
    setOpenEditProfile(false);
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
          value={searchTerm}
          handleOnChange={(e) => debouncedSearch(e.target.value)} // Handle search input change
        />
        {/* <CustomButton color={"primary"} text={"download csv"} /> */}
        <StyledButtonWrapper>
          <CustomButton
            color={"primary"}
            text={"Add Profile"}
            onClick={() => setOpenAddProfile(true)}
          />
        </StyledButtonWrapper>
      </StyledTableSection1>
      <Box overflow="auto">
        <StyledTable>
          <TableHead>
            <TableRow>
              <TableCell align="left">S/N</TableCell>
              <TableCell align="left">Id</TableCell>
              <TableCell align="left">Name</TableCell>
              <TableCell align="left">Added By</TableCell>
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
            ) : Profile.length === 0 ? (
              <TableRow>
                <TableCell colSpan={8} align="center">
                  No data to show
                </TableCell>
              </TableRow>
            ) : (
              Profile.map((user, index) => (
                <TableRow key={index}>
                  <TableCell align="left">
                    {index + 1 + page * rowsPerPage}
                  </TableCell>
                  <TableCell align="left">{user.id}</TableCell>
                  <TableCell align="left">{user.name}</TableCell>
                  <TableCell align="left">{user.addedby}</TableCell>
                  <TableCell
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      flexDirection: "row",
                    }}
                    align="right"
                  >
                    <IconButton onClick={() => handleEditProfile(user)}>
                      <Icon color="primary" fontSize="medium">
                        {"edit"}
                      </Icon>
                    </IconButton>
                    <IconButton onClick={() => handleDeleteClick(user.id)}>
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
        isModalOpen={openAddProfile}
        onCancel={handleCloseModal} // Close modal on cancel
        children={
          <AddProfile
            onClose={handleCloseModal}
            handleTableRefresh={handleRefresh}
            options={options}
          />
        }
      />

      <CustomModal
        isModalOpen={openEditProfile}
        onCancel={handleCloseModal} // Close modal on cancel
        children={
          <AddProfile
            editable={true}
            ProfileData={selectedProfile}
            handleTableRefresh={handleRefresh}
            onClose={handleCloseModal}
            options={options}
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
          Are you sure you want to delete this Profile?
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
