import React, { useState, useEffect } from "react";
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
  Button,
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
import AddLogo from "./addLogo";
import apiCall2 from "app/utils/apiCall2";
import apiCall from "app/utils/apiCall";
import { GETLOGO, DELETELOGO, GETBANK } from "app/auth/Constants";
import { useProfile } from "app/contexts/ProfileContext";
import {
  showToastError,
  showToastSuccess,
} from "app/components/Toast/ToastNotification";
import DialogModal from "app/components/DialogModal";
const downloadFile = async (url, filename) => {
  try {
    const response = await fetch(url, { method: "GET" });

    if (!response.ok) {
      throw new Error("Network response was not ok.");
    }

    const blob = await response.blob();
    const link = document.createElement("a");
    const objectURL = URL.createObjectURL(blob);

    link.href = objectURL;
    link.download = filename;
    document.body.appendChild(link);
    link.click();

    // Clean up
    document.body.removeChild(link);
    URL.revokeObjectURL(objectURL);
  } catch (error) {
    console.error("File download error:", error);
    showToastError("Failed to download file");
  }
};

export default function UpgradeTable() {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(25);
  const [openAddLogo, setOpenAddLogo] = useState(false);
  const [logos, setLogos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [logoToDelete, setLogoToDelete] = useState(null);
  const [openConfirmDelete, setOpenConfirmDelete] = useState(false);
  const [banks, setBanks] = useState([]);
  const [filteredLogos, setFilteredLogos] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [dateRange, setDateRange] = useState("");

  const GetBanks = async () => {
    setLoading(true);
    const instance = apiCall2({ useFormData: false });

    try {
      const response = await instance.get(GETBANK);

      const sortedCurrency = response.data.data.sort(
        (a, b) => new Date(b.date_trans) - new Date(a.date_trans)
      );

      setBanks(sortedCurrency);
    } catch (e) {
      const errorMessage =
        e?.response?.data?.message || "Failed to get all Profile";
      showToastError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const getLogos = async () => {
    setLoading(true); // Start loading
    const instance = apiCall2({ useFormData: false });
    try {
      const response = await instance.get(GETLOGO);

      setLogos(response.data.data);
      // setBanks(response.data.data);
    } catch (e) {
      const errorMessage =
        e?.response?.data?.message || "Failed to get all logos";
      showToastError(errorMessage);
    } finally {
      setLoading(false); // End loading
    }
  };

  useEffect(() => {
    getLogos();
    GetBanks();
  }, []);
  const handleAllFilter = async (per_page, searchQuery, dateRange) => {
    setLoading(true);
    const instance = apiCall2({ useFormData: false });

    try {
      const response = await instance.get(GETLOGO, {
        params: {
          per_page,
          searchQuery,
          startDate: dateRange[0]?.format("YYYY-MM-DD"), // Format dates
          endDate: dateRange[1]?.format("YYYY-MM-DD"),
        },
      });

      const sortedLogos = response.data.data.sort(
        (a, b) => new Date(b.date_trans) - new Date(a.date_trans)
      );

      setLogos(sortedLogos);
      setFilteredLogos(sortedLogos);
    } catch (e) {
      const errorMessage = e?.response?.data?.message || "Failed to get Logos";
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

  const handleCloseModal = () => {
    setOpenAddLogo(false);
  };

  const handleDeleteClick = (logoId) => {
    setLogoToDelete(logoId);
    setOpenConfirmDelete(true);
  };

  const handleConfirmDelete = async () => {
    const instance = apiCall({ useFormData: false });
    try {
      await instance.delete(`${DELETELOGO}${logoToDelete}`);
      showToastSuccess("Logo deleted successfully");
      await getLogos(); // Refresh data after deletion
    } catch (e) {
      const errorMessage =
        e?.response?.data?.message || "Failed to delete logo";
      showToastError(errorMessage);
    } finally {
      setOpenConfirmDelete(false);
      setLogoToDelete(null);
    }
  };

  return (
    <>
      <StyledTableSection1>
        <CustomSearchInput
          value={searchTerm}
          handleOnChange={(e) => handleSearch(e.target.value)} // Handle search input change
        />
        <StyledButtonWrapper>
          <CustomButton
            color={"primary"}
            text={"Add Logo"}
            onClick={() => setOpenAddLogo(true)}
          />
        </StyledButtonWrapper>
      </StyledTableSection1>
      <Box overflow="auto">
        <StyledTable>
          <TableHead>
            <TableRow>
              <TableCell align="left">Bank Name</TableCell>
              <TableCell align="left">Bank Code</TableCell>
              <TableCell align="left">For Receipt</TableCell>
              <TableCell align="left">Version</TableCell>
              <TableCell align="left">Download</TableCell>
              <TableCell width={"20px"}></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={8} align="center">
                  <CircularProgress />
                </TableCell>
              </TableRow>
            ) : logos.length === 0 ? (
              <TableRow>
                <TableCell colSpan={8} align="center">
                  No data to show
                </TableCell>
              </TableRow>
            ) : (
              logos.map((logo, index) => (
                <TableRow key={index}>
                  <TableCell align="left">{logo.bankname}</TableCell>
                  <TableCell align="left">{logo.bankcode}</TableCell>
                  <TableCell align="left">
                    {logo.isreceipt ? "Yes" : "No"}
                  </TableCell>
                  <TableCell align="left">{logo.version}</TableCell>
                  <TableCell align="left">
                    <IconButton
                      onClick={() =>
                        downloadFile(
                          `${
                            process.env.REACT_APP_BASE_URL + "/" + logo.download
                          }`,
                          `${logo.filename}`
                        )
                      }
                    >
                      <Icon color="red" fontSize="medium">
                        {"file_download"}
                      </Icon>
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
                    <IconButton onClick={() => handleDeleteClick(logo.id)}>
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
          count={logos.length}
          onPageChange={handleChangePage}
          rowsPerPageOptions={[25, 50, 100]}
          onRowsPerPageChange={handleChangeRowsPerPage}
          nextIconButtonProps={{ "aria-label": "Next Page" }}
          backIconButtonProps={{ "aria-label": "Previous Page" }}
        />
      </Box>
      <CustomModal
        isModalOpen={openAddLogo}
        onCancel={() => setOpenAddLogo(false)}
        children={
          <AddLogo
            onClose={handleCloseModal}
            allbanks={banks}
            handleGetAllLogo={getLogos}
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
          Are you sure you want to delete this logo?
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
