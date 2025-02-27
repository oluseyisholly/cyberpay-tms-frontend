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
import DateRangeFilter from "app/components/DateRangeFilter";
import CustomSearchInput from "app/components/SearchInput";
import CustomButton from "app/components/Button";
import { StyledTable, StyledTableSection1 } from "app/views/styles";
import apiCall2 from "app/utils/apiCall2";
import { GETTERMINALSTATE, GETTERMINALSTATEREPORT } from "app/auth/Constants";
import { showToastError } from "app/components/Toast/ToastNotification";

export default function CallHomeTable() {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(50);

  const [CallHome, setCallHome] = useState([]);
  const [loading, setLoading] = useState(false);

  const [filteredCallHome, setFilteredCallHome] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [dateRange, setDateRange] = useState([dayjs(), dayjs()]);
  const [totalrecords, setTotalRecords] = useState(0);

  const getCallHome = async () => {
    setLoading(true); // Start loading
    const instance = apiCall2({ useFormData: false });
    try {
      const response = await instance.get(GETTERMINALSTATE);
      setCallHome(response.data.data);
    } catch (e) {
      const errorMessage =
        e?.response?.data?.message || "Failed to get all CallHome";
      showToastError(errorMessage);
    } finally {
      setLoading(false); // End loading
    }
  };
  useEffect(() => {
    getCallHome();
  }, []);

  const handleAllFilter = async (
    per_page,
    searchQuery,
    dateRange,
    page = 0
  ) => {
    setLoading(true);
    const instance = apiCall2({ useFormData: false });

    try {
      const response = await instance.get(GETTERMINALSTATE, {
        params: dateRange
          ? {
              per_page,
              searchQuery,
              startDate: dateRange[0]?.format("YYYY-MM-DD"),
              endDate: dateRange[1]?.format("YYYY-MM-DD"),
              page: page + 1, // API might expect a 1-based index for pages
            }
          : {
              per_page,
              searchQuery,
              page: page + 1, // API might expect a 1-based index for pages
            },
      });

      const sortedCallhome = response.data.data.sort(
        (a, b) => new Date(b.date_trans) - new Date(a.date_trans)
      );

      setCallHome(sortedCallhome);
      setFilteredCallHome(sortedCallhome);
      setTotalRecords(response.data.pageInfo.total);
    } catch (e) {
      const errorMessage =
        e?.response?.data?.message || "Failed to get Terminal States";
      showToastError(errorMessage);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    handleAllFilter(rowsPerPage, searchTerm, dateRange, page);
  }, [page, rowsPerPage, searchTerm, dateRange]);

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
    handleAllFilter(rowsPerPage, term, dateRange, page);
  };

  const handleDateRangeFilter = (range) => {
    setDateRange(range);
    handleAllFilter(rowsPerPage, searchTerm, range, page);
  };
  const HandleDownloadCSV = async () => {
    const instance = apiCall2({ useFormData: false }); // Use the same instance you used to fetch transactions
    try {
      const response = await instance.get(GETTERMINALSTATEREPORT, {
        params: dateRange
          ? {
              searchQuery: searchTerm,
              startDate: dateRange[0]?.format("YYYY-MM-DD"),
              endDate: dateRange[1]?.format("YYYY-MM-DD"),
            }
          : {
              searchQuery: searchTerm,
            },
        responseType: "blob", // Set responseType to blob to handle binary data (CSV)
      });

      const blob = new Blob([response.data], {
        type: response.headers["content-type"],
      });
      const url = window.URL.createObjectURL(blob);

      // Download the file with a relevant filename
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute(
        "download",
        `transactions_${new Date().toISOString()}.csv`
      );

      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (error) {
      showToastError("Failed to download the CSV file");
    }
  };

  return (
    <>
      <Box
        component={"section"}
        sx={{
          paddingBlock: "30px",
          display: "flex",
          gap: "20px",
          alignItems: "center",
          flexWrap: "wrap",
        }}
        width="100%"
      >
        <DateRangeFilter
          maxWidth={"250px"}
          value={dateRange}
          handleChange={handleDateRangeFilter}
        />
        <CustomSearchInput
          maxWidth={"300px"}
          value={searchTerm}
          handleOnChange={(e) => handleSearch(e.target.value)} // Handle search input change
        />
        <CustomButton
          color={"primary"}
          text={"download csv"}
          onClick={HandleDownloadCSV}
        />
      </Box>
      <Box overflow="auto">
        <StyledTable style={{ width: "1400px" }}>
          <TableHead>
            <TableRow>
              <TableCell align="left">N</TableCell>
              <TableCell align="left">Merchant Name</TableCell>
              <TableCell align="left">Serial Number</TableCell>
              <TableCell align="left">Battery Level</TableCell>
              <TableCell align="left">Charge Status</TableCell>
              <TableCell align="left">Terminal ID</TableCell>
              <TableCell align="left">Merchant ID</TableCell>
              <TableCell align="left">Comms Method</TableCell>
              <TableCell align="left">Model Name</TableCell>
              <TableCell align="left">Manufacturer</TableCell>
              <TableCell align="left">Last Transaction</TableCell>
              <TableCell align="left">Date</TableCell>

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
            ) : CallHome.length === 0 ? (
              <TableRow>
                <TableCell colSpan={20} align="center">
                  No data to show
                </TableCell>
              </TableRow>
            ) : (
              filteredCallHome.map((callhome, index) => (
                <TableRow key={index}>
                  <TableCell align="left">
                    {index + 1 + page * rowsPerPage}
                  </TableCell>
                  <TableCell align="left">{callhome.merchantname}</TableCell>
                  <TableCell align="left">{callhome.serial_number}</TableCell>
                  <TableCell align="left">{callhome.battery_level}</TableCell>
                  <TableCell align="left">{callhome.charge_status}</TableCell>
                  <TableCell align="left">{callhome.terminal_id}</TableCell>
                  <TableCell align="left">{callhome.merchant_id}</TableCell>
                  <TableCell align="left">{callhome.comms_method}</TableCell>
                  <TableCell align="left">
                    {callhome.terminal_model_name}
                  </TableCell>
                  <TableCell align="left">
                    {callhome.terminal_manufacturer}
                  </TableCell>
                  <TableCell align="left">
                    {callhome.last_transaction_attempt_time}
                  </TableCell>
                  <TableCell align="left">{callhome.date}</TableCell>

                  <TableCell
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      flexDirection: "row",
                    }}
                    align="right"
                  >
                    {/* <IconButton>
                      <VisibilityIcon />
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
    </>
  );
}
