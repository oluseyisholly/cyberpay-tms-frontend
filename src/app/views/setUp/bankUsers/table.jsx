import { useState, useEffect } from "react";
import {
  Box,
  TableRow,
  TableBody,
  TableCell,
  TableHead,
  TablePagination,
  CircularProgress,
  IconButton,
  Icon,
} from "@mui/material";
import DateRangeFilter from "app/components/DateRangeFilter";
import CustomSearchInput from "app/components/SearchInput";
import CustomButton from "app/components/Button";
import { StyledButtonWrapper, StyledTable } from "app/views/styles";
import { StyledTableSection1 } from "app/views/styles";
import { GETUSERS, MERCHANTSACTIVATE } from "app/auth/Constants";
import apiCall2 from "app/utils/apiCall2";
import {
  showToastError,
  showToastSuccess,
} from "app/components/Toast/ToastNotification";
import dayjs from "dayjs";
import { saveAs } from "file-saver";
import AddBankUser from "./addBankUsers";
import CustomModal from "app/components/CustomModal";
import apiCall from "app/utils/apiCall";
import { Visibility } from "@mui/icons-material";
import View from "./view";
import VerificationStatus from "app/views/status";
import { verifyData } from "app/utils/constant";

export default function BankUsersTable() {
  const [openAddBankUsers, setOpenAddBankUsers] = useState(false);
  const [openEditBankUsers, setOpenEditBankUsers] = useState(false);
  const [openView, setOpenView] = useState(false);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(50);
  const [BankUsers, setBankUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [dateRange, setDateRange] = useState([dayjs(), dayjs()]);
  const [filteredBankUsers, setFilteredBankUsers] = useState([]);
  const [bankUserData, setBankUserData] = useState({});

  const [totalrecords, setTotalRecords] = useState(0);

  const handleAllFilter = async (
    per_page,
    searchQuery,
    dateRange,
    page = 0
  ) => {
    setLoading(true);
    const instance = apiCall2({ useFormData: false });

    try {
      const response = await instance.get(GETUSERS, {
        params: {
          per_page,
          searchQuery,
          startDate: dateRange[0]?.format("YYYY-MM-DD"), // Format dates
          endDate: dateRange[1]?.format("YYYY-MM-DD"),
          page: page + 1, // API might expect a 1-based index for pages
        },
      });

      const sortedBankUsers = response.data.data.sort(
        (a, b) => new Date(b.datecreated) - new Date(a.datecreated)
      );

      setBankUsers(sortedBankUsers);
      setFilteredBankUsers(sortedBankUsers);
      setTotalRecords(response.data.pageInfo.total);
    } catch (e) {
      const errorMessage =
        e?.response?.data?.message || "Failed to get BankUsers";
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
    setPage(0);
    handleAllFilter(rowsPerPage, term, dateRange);
  };

  const handleDateRangeFilter = (range) => {
    setDateRange(range);
    handleAllFilter(rowsPerPage, searchTerm, range);
  };

  const handleGetAllBankUsers = () => {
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
  // const generateCSV = (BankUsers) => {
  //   const headers = [
  //    "S/N",
  //     "Id",
  //     "Name",
  //     "Key",
  //   ];

  //   const rows = BankUsers.map((BankUsers,index) => [
  //     index + 1,
  //     BankUsers.id,
  //     BankUsers.name,
  //     BankUsers.component1,
  //   ]);

  //   const csvContent = [
  //     headers.join(","),
  //     ...rows.map((row) => row.join(",")),
  //   ].join("\n");

  //   const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  //   saveAs(blob, "BankUsers.csv");
  // };

  const handleCloseModal = () => {
    setOpenAddBankUsers(false);
  };

  const ActivateBankUser = async (
    ActivateBankUserId,
    action,
    email,
    username
  ) => {
    const instance = apiCall({ useFormData: false });

    try {
      const response = await instance.post(MERCHANTSACTIVATE, {
        id: ActivateBankUserId,
        active: action,
        email: email,
        username: username,
      });

      if (response.status === 200) {
        showToastSuccess("ActivateBankUser verified successfully");
        // Reload the ActivateBankUser list to update the status
        handleAllFilter(rowsPerPage, searchTerm, dateRange);
      }
    } catch (e) {
      const errorMessage =
        e?.response?.data?.message || "Failed to activate ActivateBankUser";
      showToastError(errorMessage);
    }
  };

  const openViewModal = (data) => {
    setBankUserData(data);
    setOpenView(true);
  };

  const handleEditBankUser = (data) => {
    setBankUserData(data);
    setOpenEditBankUsers(true);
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
        {/* <CustomButton
          color={"primary"}
          text={"download csv"}
          onClick={() => generateCSV(filteredBankUsers)}
        /> */}
        <StyledButtonWrapper>
          <CustomButton
            color={"primary"}
            text={"ADD BankUsers"}
            onClick={() => setOpenAddBankUsers(true)}
          />
        </StyledButtonWrapper>
      </StyledTableSection1>
      <Box overflow="auto">
        <StyledTable>
          <TableHead>
            <TableRow>
              <TableCell align="left">S/N</TableCell>
              <TableCell align="left">Full Name</TableCell>
              <TableCell align="left">User Name</TableCell>
              <TableCell align="left">Email</TableCell>
              <TableCell align="left">Bank</TableCell>
              <TableCell align="left">Block Status</TableCell>
              <TableCell align="left">Verification Status</TableCell>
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
            ) : BankUsers.length === 0 ? (
              <TableRow>
                <TableCell colSpan={20} align="center">
                  No data to show
                </TableCell>
              </TableRow>
            ) : (
              filteredBankUsers.map((bankUser, index) => (
                <TableRow key={index}>
                  <TableCell align="left">
                    {index + 1 + page * rowsPerPage}
                  </TableCell>
                  <TableCell align="left">{bankUser.fullname}</TableCell>
                  <TableCell align="left">{bankUser.username}</TableCell>
                  <TableCell align="left">{bankUser.email}</TableCell>
                  <TableCell align="left">{bankUser.bankname}</TableCell>
                  <TableCell
                    sx={{
                      color:
                        bankUser.status == verifyData.active ? "green" : "grey",
                    }}
                    align="left"
                  >
                    {bankUser.status}
                  </TableCell>
                  <TableCell align="left">
                    <VerificationStatus
                      value={
                        bankUser.approved == verifyData.true
                          ? verifyData.approved
                          : bankUser.approved == verifyData.false
                          ? verifyData.rejected
                          : bankUser.approved
                      }
                    />
                  </TableCell>

                  <TableCell sx={{ display: "flex" }} align="left">
                    {/* <IconButton
                      onClick={() =>
                        ActivateBankUser(
                          bankUser.id,
                          bankUser.active,
                          bankUser.email,
                          bankUser.username
                        )
                      }
                    >
                      {bankUser.active === true ? (
                        <CustomButton color="error" text="Block" />
                      ) : (
                        <CustomButton color="primary" text="Activate" />
                      )}
                    </IconButton> */}
                    <IconButton onClick={() => handleEditBankUser(bankUser)}>
                      <Icon color="primary" fontSize="medium">
                        {"edit"}
                      </Icon>
                    </IconButton>
                    <IconButton onClick={() => openViewModal(bankUser)}>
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
        isModalOpen={openAddBankUsers}
        onCancel={handleCloseModal} // Close modal on cancel
        children={
          <AddBankUser
            onClose={handleCloseModal}
            handleGetAllBankUsers={handleGetAllBankUsers}
          />
        }
      />

      <CustomModal
        isModalOpen={openEditBankUsers}
        onCancel={() => setOpenEditBankUsers(false)} // Close modal on cancel
        children={
          <AddBankUser
            editable={true}
            onClose={() => setOpenEditBankUsers(false)}
            handleGetAllBankUsers={handleGetAllBankUsers}
            bankUserData={bankUserData}
          />
        }
      />

      <CustomModal
        isModalOpen={openView}
        onCancel={() => setOpenView(false)}
        children={
          <View
            bankUserData={bankUserData}
            onClose={() => setOpenView(false)}
            getbankUsers={handleGetAllBankUsers}
          />
        }
      />
    </>
  );
}
