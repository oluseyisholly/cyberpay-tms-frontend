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
import { StyledButtonWrapper, StyledTable } from "app/views/styles";
import { StyledTableSection1 } from "app/views/styles";
import {
  GETINSTANTSETTLEMENTMERCHANTSWALLETHISTORY,
  GETINSTANTSETTLEMENTMERCHANTSWALLETHISTORYPERMERCHANT,
} from "app/auth/Constants";
import apiCall from "app/utils/apiCall";
import { showToastError } from "app/components/Toast/ToastNotification";
import { formartFromkoboToNaira, formatDateTime } from "app/utils/utils";
import DateRangeFilter from "app/components/DateRangeFilter";
import { authRoles } from "app/auth/authRoles";
import useAuth from "app/hooks/useAuth";
import CustomButton from "app/components/Button";
import ViewWalletDetails from "./viewWalletDetails";
import CustomModal from "app/components/CustomModal";
import Payout from "./payout";
import { TransactionData } from "app/utils/constant";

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
  const [balance, setBalance] = useState(false);
  const [dateRefreshValue, setDateRefreshValue] = useState();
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
        : `${GETINSTANTSETTLEMENTMERCHANTSWALLETHISTORY}${walletId}`;

      const response = await instance.get(endpoint, {
        params: {
          per_page,
          searchQuery,
          fromDate: dateRange
            ? dateRange[0]?.format("DD-MM-YYYY")
            : dayjs()?.format("DD-MM-YYYY"), // Format dates
          toDate: dateRange
            ? dateRange[1]?.format("DD-MM-YYYY")
            : dayjs()?.format("DD-MM-YYYY"),
          page: page + 1,
        },
      });

      setMerchant(response?.data?.items || []);
      setTotalRecords(response?.data?.pageSize);
    } catch (e) {
      console.log(e);
      const errorMessage =
        e?.response?.data?.message || "Failed to get Merchant";
      showToastError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    handleAllFilter(rowsPerPage, searchTerm, dateRange, page);
  }, [page, rowsPerPage]);

  const handleGetWalletTransactionHistory = async () => {
    handleAllFilter(rowsPerPage, searchTerm, dateRange, page);
  };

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

  const handleClosePayout = () => {
    setOpenPayout(false);
  };

  const handleOpenPayout = () => {
    setDateRefreshValue(new Date());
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
              onClick={() => {
                setOpenViewWalletDetails(true);
                setDateRefreshValue(new Date());
              }}
            />
          )}
        </StyledButtonWrapper>
      </StyledTableSection1>
      <Box overflow="auto">
        <StyledTable>
          <TableHead>
            <TableRow>
              <TableCell align="left">S/N</TableCell>
              <TableCell align="left">Wallet Id</TableCell>
              <TableCell align="left">Amount</TableCell>
              <TableCell align="left">Reference</TableCell>

              <TableCell align="left">Transaction Type</TableCell>
              <TableCell align="left">Description</TableCell>
              <TableCell align="left">Time</TableCell>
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
                  <TableCell align="left">{merchant?.walletId}</TableCell>
                  <TableCell align="left">
                    {formartFromkoboToNaira(merchant?.amount)}
                  </TableCell>
                  <TableCell align="left">{merchant?.reference}</TableCell>
                  <TableCell align="left">
                    <CustomButton
                      height={"22px"}
                      text={merchant?.transactionType}
                      color={
                        String(merchant?.transactionType) ===
                        TransactionData.credit
                          ? "success"
                          : "error"
                      }
                    />
                  </TableCell>
                  <TableCell align="left">{merchant?.description}</TableCell>
                  <TableCell align="left">
                    {formatDateTime(merchant?.createdOn)}
                  </TableCell>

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
        children={
          <ViewWalletDetails
            openPayout={handleOpenPayout}
            isModalOpen={openViewWalletDetails}
            setBalance={setBalance}
            refreshValue={dateRefreshValue}
          />
        }
      />

      <CustomModal
        isModalOpen={openPayout}
        onCancel={() => handleBackPayout()}
        children={
          <Payout
            handleGetWalletTransactionHistory={
              handleGetWalletTransactionHistory
            }
            handleClosePayout={handleClosePayout}
            balance={balance}
          />
        }
      />
    </>
  );
}
