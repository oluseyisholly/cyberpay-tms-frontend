import { useState, useEffect } from "react";
import {
  Box,
  TableRow,
  TableBody,
  TableCell,
  TableHead,
  TablePagination,
  CircularProgress,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  IconButton,
  Icon,
} from "@mui/material";
import dayjs from "dayjs";
import DateRangeFilter from "app/components/DateRangeFilter";
import CustomSearchInput from "app/components/SearchInput";
import CustomButton from "app/components/Button";
import { StyledButtonWrapper, StyledTable } from "app/views/styles";
import { StyledTableSection1 } from "app/views/styles";
import { GETCURRENCY, DELETECURRENCY } from "app/auth/Constants";
import apiCall2 from "app/utils/apiCall2";
import apiCall from "app/utils/apiCall";
import {
  showToastError,
  showToastSuccess,
} from "app/components/Toast/ToastNotification";
import { saveAs } from "file-saver";
import AddCurrency from "./addCurrency";
import CustomModal from "app/components/CustomModal";
import { debounceTimer } from "app/utils/utils";
import { debounce } from "lodash";
import { useCallback } from "react";

export default function CurrencyTable() {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(50);
  const [Currency, setCurrency] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [dateRange, setDateRange] = useState("");
  const [filteredCurrency, setFilteredCurrency] = useState([]);
  const [CurrencyToDelete, setCurrencyToDelete] = useState(null);
  const [openConfirmDelete, setOpenConfirmDelete] = useState(false);
  const [openAddCurrency, setOpenAddCurrency] = useState(false);
  const [openEditCurrency, setOpenEditCurrency] = useState(false);
  const [selectedCurrency, setSelectedCurrency] = useState(null);
  const getCurrency = async () => {
    setLoading(true); // Start loading
    const instance = apiCall2({ useFormData: false });
    try {
      const response = await instance.get(GETCURRENCY);
      const sortedCurrency = response.data.data.sort(
        (a, b) => new Date(b.datecreated) - new Date(a.datecreated)
      );
      setCurrency(sortedCurrency);
      setFilteredCurrency(sortedCurrency);
    } catch (e) {
      const errorMessage =
        e?.response?.data?.message || "Failed to get all Currencys";
      showToastError(errorMessage);
    } finally {
      setLoading(false); // End loading
    }
  };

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
      const response = await instance.get(GETCURRENCY, {
        params: {
          per_page,
          searchQuery,
          startDate: dateRange[0]?.format("YYYY-MM-DD"), // Format dates
          endDate: dateRange[1]?.format("YYYY-MM-DD"),
          page: page + 1, // API might expect a 1-based index for pages
        },
      });

      const sortedCurrency = response.data.data.sort(
        (a, b) => new Date(b.datecreated) - new Date(a.datecreated)
      );

      setCurrency(sortedCurrency);
      setFilteredCurrency(sortedCurrency);
      setTotalRecords(response.data.pageInfo.total);
    } catch (e) {
      const errorMessage =
        e?.response?.data?.message || "Failed to get Currency";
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

  const debouncedSearch = useCallback(
    debounce(handleSearch, debounceTimer),
    []
  );

  const handleDateRangeFilter = (range) => {
    setDateRange(range);
    handleAllFilter(rowsPerPage, searchTerm, range);
  };

  const getAllCurrencies = () => {
    handleAllFilter(rowsPerPage, searchTerm, dateRange);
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
  // const generateCSV = (Currency) => {
  //   const headers = ["S/N", "Id", "Name", "Code"];

  //   const rows = Currency.map((Currency, index) => [
  //     index + 1,
  //     Currency.id,
  //     Currency.name,
  //     Currency.code,
  //   ]);

  //   const csvContent = [
  //     headers.join(","),
  //     ...rows.map((row) => row.join(",")),
  //   ].join("\n");

  //   const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  //   saveAs(blob, "Currency.csv");
  // };

  const handleDeleteClick = (hostId) => {
    setCurrencyToDelete(hostId);
    setOpenConfirmDelete(true);
  };
  const handleConfirmDelete = async () => {
    const instance = apiCall({ useFormData: false });
    try {
      await instance.delete(`${DELETECURRENCY}/${CurrencyToDelete}`);
      showToastSuccess("Currency deleted successfully");
      getCurrency(); // Refresh data after deletion
    } catch (e) {
      const errorMessage =
        e?.response?.data?.message || "Failed to delete Currency";
      showToastError(errorMessage);
    } finally {
      setOpenConfirmDelete(false);
      setCurrencyToDelete(null);
    }
  };
  const handleEditCurrency = (key) => {
    setSelectedCurrency(key);
    setOpenEditCurrency(true);
  };
  const handleCloseModal = () => {
    setOpenAddCurrency(false);
    setOpenEditCurrency(false);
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
          maxWidth={"300px"}
          handleOnChange={(e) => {
            debouncedSearch(e.target.value);
          }}
        />
        {/* <CustomButton
          color={"primary"}
          text={"download csv"}
          onClick={() => generateCSV(filteredCurrency)}
        /> */}
        <StyledButtonWrapper>
          <CustomButton
            color={"primary"}
            text={"ADD Currencies"}
            onClick={() => setOpenAddCurrency(true)}
          />
        </StyledButtonWrapper>
      </StyledTableSection1>
      <Box overflow="auto">
        <StyledTable style={{ width: "100%" }}>
          <TableHead>
            <TableRow>
              <TableCell align="left">SN</TableCell>
              <TableCell align="left">Name</TableCell>
              <TableCell align="left">Abbreviation</TableCell>
              <TableCell align="left">code</TableCell>
              <TableCell align="left">Added By</TableCell>
              <TableCell align="left">Name created</TableCell>
              <TableCell align="left">Date created</TableCell>
              <TableCell width={"20px"}></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={20} align="center">
                  <CircularProgress />
                </TableCell>
              </TableRow>
            ) : Currency.length === 0 ? (
              <TableRow>
                <TableCell colSpan={20} align="center">
                  No data to show
                </TableCell>
              </TableRow>
            ) : (
              filteredCurrency.map((Currency, index) => (
                <TableRow key={index}>
                  <TableCell align="left">
                    {index + 1 + page * rowsPerPage}
                  </TableCell>
                  <TableCell align="left">{Currency.name}</TableCell>
                  <TableCell align="left">{Currency.abbreviation}</TableCell>
                  <TableCell align="left">{Currency.code}</TableCell>
                  <TableCell align="left">{Currency.addedby}</TableCell>
                  <TableCell align="left">{Currency.namecreated}</TableCell>
                  <TableCell align="left">{Currency.datecreated}</TableCell>

                  <TableCell
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      flexDirection: "row",
                    }}
                    align="right"
                  >
                    <IconButton onClick={() => handleEditCurrency(Currency)}>
                      <Icon color="primary" fontSize="medium">
                        {"edit"}
                      </Icon>
                    </IconButton>
                    <IconButton onClick={() => handleDeleteClick(Currency.id)}>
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
        isModalOpen={openAddCurrency}
        onCancel={handleCloseModal} // Close modal on cancel
        children={
          <AddCurrency
            onClose={handleCloseModal}
            getAllCurrencies={getAllCurrencies}
          />
        }
      />
      <CustomModal
        isModalOpen={openEditCurrency}
        onCancel={handleCloseModal} // Close modal on cancel
        children={
          <AddCurrency
            editable={true}
            CurrencyData={selectedCurrency}
            onClose={handleCloseModal}
            getAllCurrencies={getAllCurrencies}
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
          Are you sure you want to delete this Currency?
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
