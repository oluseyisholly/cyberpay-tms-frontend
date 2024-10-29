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
import { StyledTable, StyledTableSection1 } from "app/views/styles";
import CustomModal from "app/components/CustomModal";
import AddMerchant from "./add";
import apiCall2 from "app/utils/apiCall2";
import apiCall from "app/utils/apiCall";
import { GETMERCHANTS, MERCHANTSACTIVATE } from "app/auth/Constants";
import { showToastError, showToastSuccess } from "app/components/Toast/ToastNotification";
import { CheckCircle } from "@mui/icons-material";

export default function MerchantTable() {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(25);
  const [openAddMerchant, setOpenAddMerchant] = useState(false);
  const [openEditMerchant, setOpenEditMerchant] = useState(false);
  const [loading, setLoading] = useState(false);
  const [merchants, setMerchants] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [dateRange, setDateRange] = useState([dayjs(), dayjs()]);
  const [totalRecords, setTotalRecords] = useState(0);

  // Loading state for each merchant
  const [loadingMerchantIds, setLoadingMerchantIds] = useState([]);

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

  useEffect(() => {
    getMerchants(rowsPerPage, searchTerm, dateRange);
  }, [rowsPerPage, searchTerm, dateRange]);

  const handleSearch = (term) => {
    setSearchTerm(term);
    getMerchants(rowsPerPage, term, dateRange);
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
    getMerchants();
  };

  const ActivateMerchant = async (merchantId, action, email, username) => {
    const instance = apiCall({ useFormData: false });
    setLoadingMerchantIds((prev) => [...prev, merchantId]);
  
    try {
      const response = await instance.post(MERCHANTSACTIVATE, {
        id: merchantId,
        active: action,
        email,
        username,
      });
  
      if (response.status === 200 || response.status === 201) {
        if (action) {
          // This means you are activating the merchant
          showToastSuccess("Merchant verifying request sent successfully");
        } else {
          // This means you are blocking the merchant
          showToastSuccess("Merchant block request sent successfully");
        }
  
        // Only refresh the merchant list if activating
        if (action) {
          getMerchants(rowsPerPage, searchTerm, dateRange);
        }
      }
    } catch (e) {
      const errorMessage =
        e?.response?.data?.message || "Failed to change merchant status";
      showToastError(errorMessage);
    } finally {
      setLoadingMerchantIds((prev) =>
        prev.filter((id) => id !== merchantId)
      );
    }
  };
  

  return (
    <>
      <StyledTableSection1>
        <div>
          <DateRangeFilter
            maxWidth={"250px"}
            value={dateRange}
            handleChange={handleDateRangeFilter}
          />
          <CustomSearchInput
            maxWidth={"300px"}
            handleOnChange={(e) => {
              handleSearch(e.target.value);
            }}
          />
          <CustomButton color={"primary"} text={"download csv"} />
        </div>
        <CustomButton
          color={"primary"}
          text={"Add "}
          onClick={() => setOpenAddMerchant(true)}
        />
      </StyledTableSection1>
      <Box overflow="auto">
        <StyledTable style={{ width: "1400px" }}>
          <TableHead>
            <TableRow>
              <TableCell align="left">N</TableCell>
              <TableCell align="left">Id</TableCell>
              <TableCell align="left">Full Name</TableCell>
              <TableCell align="left">Email</TableCell>
              <TableCell align="left">Business Name</TableCell>
              <TableCell align="left">NIN</TableCell>
              <TableCell align="left">BVN</TableCell>
              <TableCell align="left">Merchant Id</TableCell>
              <TableCell align="left">Status</TableCell>
              <TableCell align="left">Actions</TableCell>
              <TableCell width={"20px"}></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {merchants
              .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
              .map((merchant, index) => (
                <TableRow key={index}>
                  <TableCell align="left">{index + 1}</TableCell>
                  <TableCell align="left">{merchant.id}</TableCell>
                  <TableCell align="left">{merchant.fullname}</TableCell>
                  <TableCell align="left">{merchant.email}</TableCell>
                  <TableCell align="left">{merchant.businessname}</TableCell>
                  <TableCell align="left">{merchant.nin}</TableCell>
                  <TableCell align="left">{merchant.bvn}</TableCell>
                  <TableCell align="left">{merchant.merchantid}</TableCell>
                  <TableCell align="left">{merchant.status}</TableCell>
                  <TableCell align="left">
                    <IconButton
                      onClick={() =>
                        ActivateMerchant(
                          merchant.id,
                          !merchant.active, // Negate the current status for toggling
                          merchant.email,
                          merchant.username
                        )
                      }
                      disabled={loadingMerchantIds.includes(merchant.id)}
                    >
                      {loadingMerchantIds.includes(merchant.id) ? (
                        <CircularProgress size={24} />
                      ) : merchant.active ? (
                        <CustomButton color="error" text="Block" />
                      ) : (
                        <CustomButton color="primary" text="Activate" />
                      )}
                    </IconButton>
                  </TableCell>
                  <TableCell
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      flexDirection: "row",
                    }}
                    align="right"
                  >
                    {/* Optional additional action buttons */}
                  </TableCell>
                </TableRow>
              ))}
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
        children={<AddMerchant />}
      />
      <CustomModal
        isModalOpen={openEditMerchant}
        modalWidth={"700px"}
        onCancel={() => setOpenEditMerchant(false)}
        children={<AddMerchant onClose={handleCloseModal} />}
      />
    </>
  );
}
