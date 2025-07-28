import { useState, useEffect } from "react";
import {
  Box,
  TableRow,
  TableBody,
  TableCell,
  TableHead,
  TablePagination,
  CircularProgress,
} from "@mui/material";
import dayjs from "dayjs";
import CustomSearchInput from "app/components/SearchInput";
import { StyledButtonWrapper, StyledTable } from "app/views/styles";
import { StyledTableSection1 } from "app/views/styles";
import {
  GETINSTANTSETTLEMENTMERCHANTSWALLETHISTORY,
  GETINSTANTSETTLEMENTMERCHANTSWALLETHISTORYPERMERCHANT,
} from "app/auth/Constants";
import apiCall from "app/utils/apiCall";
import { showToastError } from "app/components/Toast/ToastNotification";
import { debounceTimer } from "app/utils/utils";
import { useCallback } from "react";
import debounce from "lodash.debounce";
import DateRangeFilter from "app/components/DateRangeFilter";
import { authRoles } from "app/auth/authRoles";
import useAuth from "app/hooks/useAuth";
import CustomButton from "app/components/Button";
import ViewWalletDetails from "./viewWalletDetails";
import CustomModal from "app/components/CustomModal";
import Payout from "./payout";

export default function WalletHistoryTable({ walletId = "" }) {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(50);
  const [merchant, setMerchant] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [openViewWalletDetails, setOpenViewWalletDetails] = useState(false);
  const [totalrecords, setTotalRecords] = useState(0);
  const [dateRange, setDateRange] = useState([dayjs(), dayjs()]);
  const [openPayout, setOpenPayout] = useState(false);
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
      const instance = apiCall({ useFormData: false });

      const endpoint = isMerchantRole
        ? GETINSTANTSETTLEMENTMERCHANTSWALLETHISTORYPERMERCHANT
        : `${GETINSTANTSETTLEMENTMERCHANTSWALLETHISTORY}${walletId}}`;

      const response = await instance.get(endpoint, {
        params: {
          per_page,
          searchQuery,
          fromDate: dateRange[0]?.format("DD-MM-YYYY"), // Format dates
          toDate: dateRange[1]?.format("DD-MM-YYYY"),
          page: page + 1,
        },
      });

      setMerchant(response?.data?.items || []);
      setTotalRecords(response?.data?.pageSize);
    } catch (e) {
      const errorMessage =
        e?.response?.data?.message || "Failed to get Merchant";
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

  const openViewModal = (data) => {
    setOpenViewWalletDetails(true);
  };

  const handleBackPayout = () => {
    setOpenPayout(false);
    setOpenViewWalletDetails(true);
  };

  const handleOpenPayout = () => {
    setOpenViewWalletDetails(false);
    setOpenPayout(true);
  };

  const handleDateRangeFilter = (range) => {
    setDateRange(range);
    handleAllFilter(rowsPerPage, searchTerm, range, page);
  };

  return (
    <>
      <StyledTableSection1>
        <DateRangeFilter
          value={dateRange}
          handleChange={handleDateRangeFilter}
        />

        <StyledButtonWrapper>
          {/* <CustomSearchInput
            maxWidth={"300px"}
            handleOnChange={(e) => {
              debouncedSearch(e.target.value);
            }}
          /> */}
          {isMerchantRole && (
            <CustomButton
              color={"primary"}
              text={"view wallet Details"}
              onClick={() => setOpenViewWalletDetails(true)}
            />
          )}
        </StyledButtonWrapper>
      </StyledTableSection1>
      <Box overflow="auto">
        <StyledTable>
          <TableHead>
            <TableRow>
              <TableCell align="left">SN</TableCell>
              <TableCell align="left">Full Name</TableCell>
              <TableCell align="left">Email</TableCell>
              <TableCell align="left">Business Name</TableCell>
              <TableCell align="left">Merchant Id</TableCell>
              <TableCell align="left"></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={20} align="center">
                  <CircularProgress />
                </TableCell>
              </TableRow>
            ) : merchant.length === 0 ? (
              <TableRow>
                <TableCell colSpan={20} align="center">
                  No data to show
                </TableCell>
              </TableRow>
            ) : (
              merchant.map((merchant, index) => (
                <TableRow key={index}>
                  <TableCell align="left">
                    {index + 1 + page * rowsPerPage}
                  </TableCell>
                  <TableCell align="left">{merchant?.fullname}</TableCell>
                  <TableCell align="left">{merchant?.email}</TableCell>
                  <TableCell align="left">{merchant?.businessname}</TableCell>
                  <TableCell align="left">{merchant?.merchantid}</TableCell>
                  <TableCell
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      flexDirection: "row",
                    }}
                    align="right"
                  >
                    {/* <IconButton onClick={() => handleDeleteClick(merchant.id)}>
                      <Icon color="error" fontSize="medium">
                        {"delete"}
                      </Icon>
                    </IconButton> */}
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
        isModalOpen={openViewWalletDetails}
        onCancel={() => setOpenViewWalletDetails(false)}
        children={<ViewWalletDetails openPayout={handleOpenPayout} />}
      />

      <CustomModal
        isModalOpen={openPayout}
        onCancel={() => handleBackPayout()}
        children={<Payout />}
      />
    </>
  );
}
