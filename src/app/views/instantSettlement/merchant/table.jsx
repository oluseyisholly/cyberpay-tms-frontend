import { useState, useEffect } from "react";
import {
  Box,
  TableRow,
  TableBody,
  TableCell,
  TableHead,
  IconButton,
  TablePagination,
  CircularProgress,
} from "@mui/material";
import dayjs from "dayjs";
import CustomSearchInput from "app/components/SearchInput";
import CustomModal from "app/components/CustomModal";
import { StyledButtonWrapper, StyledTable } from "app/views/styles";
import { StyledTableSection1 } from "app/views/styles";
import { GETINSTANTSETTLEMENTMERCHANTS } from "app/auth/Constants";
import apiCall2 from "app/utils/apiCall2";
import {
  showToastError,
  showToastSuccess,
} from "app/components/Toast/ToastNotification";
import { Visibility } from "@mui/icons-material";
import { debounceTimer, downloadFile } from "app/utils/utils";
import { useCallback } from "react";
import debounce from "lodash.debounce";
import View from "./view";

export default function StockTable() {
  const [openAddMerchant, setOpenAddMerchant] = useState(false);
  const [openEditMerchant, setOpenEditMerchant] = useState(false);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(50);
  const [merchant, setMerchant] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedMerchant, setSelectedMerchant] = useState(null); // State to store selected Merchant data
  const [merchantToDelete, setMerchantToDelete] = useState(null);
  const [openConfirmDelete, setOpenConfirmDelete] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [dateRange, setDateRange] = useState([dayjs(), dayjs()]);
  const [openViewMerchant, setOpenViewMerchant] = useState(false);
  const [totalrecords, setTotalRecords] = useState(0);

  const handleAllFilter = async (
    per_page,
    searchQuery,
    dateRange,
    page = 0
  ) => {
    try {
      setLoading(true);
      const instance = apiCall2({ useFormData: false });
      const response = await instance.get(GETINSTANTSETTLEMENTMERCHANTS, {
        params: {
          per_page,
          searchQuery,
          // startDate: dateRange[0]?.format("YYYY-MM-DD"), // Format dates
          // endDate: dateRange[1]?.format("YYYY-MM-DD"),
          page: page + 1,
        },
      });
      setMerchant(response?.data?.data || []);
      setTotalRecords(response?.data?.pageInfo.total);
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

  const handleCloseModal = () => {
    setOpenAddMerchant(false);
    setOpenEditMerchant(false);
  };

  const handleEditMerchant = (key) => {
    setSelectedMerchant(key);
    setOpenEditMerchant(true);
  };

  const handleDeleteClick = (merchantId) => {
    setMerchantToDelete(merchantId);
    setOpenConfirmDelete(true);
  };

  const openViewModal = (data) => {
    setSelectedMerchant(data);
    setOpenViewMerchant(true);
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
            text={"Upload Merchant"}
            onClick={handleOpenUploadDialog}
          /> */}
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
              <TableCell align="left">Wallet Id</TableCell>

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
                  <TableCell align="left">{merchant?.walletid}</TableCell>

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
                    <IconButton onClick={() => openViewModal(merchant)}>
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
        isModalOpen={openViewMerchant}
        onCancel={() => setOpenViewMerchant(false)}
        children={<View merchantData={selectedMerchant} />}
      />
    </>
  );
}
