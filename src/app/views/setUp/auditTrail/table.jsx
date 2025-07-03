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
import { GETAUDITTRAIL } from "app/auth/Constants";
import { showToastError } from "app/components/Toast/ToastNotification";
import { debounceTimer, formatDateTime } from "app/utils/utils";
import { useCallback } from "react";
import { debounce } from "lodash";

// STYLED COMPONENT
// const StyledTable = styled(Table)(() => ({
//   whiteSpace: "pre",
//   minWidth: "",
//   tableLayout: 'auto',
//   "& thead": {
//     "& tr": {
//       "& th": {
//         paddingLeft: 0,
//         paddingRight: 0,
//         fontSize: "14px",
//         wordBreak: "normal",
//       },
//     },
//   },
//   "& tbody": {
//     "& tr": {
//       "& td": {
//         paddingLeft: 0,
//         textTransform: "capitalize",
//         // whiteSpace: "nowrap",
//         // overflow: "hidden",
//         // textOverflow: "ellipsis",
//       },
//     },
//   },
// }));

export default function AuditTrailsTable() {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(50);
  const [searchTerm, setSearchTerm] = useState("");
  const [dateRange, setDateRange] = useState([dayjs(), dayjs()]);
  const [loading, setLoading] = useState(false);
  const [audits, setAudits] = useState([]);
  const [filteredAudit, setFilteredAudit] = useState([]);
  const [totalrecords, setTotalRecords] = useState(0);

  const getAudit = async () => {
    setLoading(true); // Start loading
    const instance = apiCall2({ useFormData: false });
    try {
      const response = await instance.get(GETAUDITTRAIL);
      setAudits(response.data.data);
    } catch (e) {
      const errorMessage =
        e?.response?.data?.message || "Failed to get all Audit";
      showToastError(errorMessage);
    } finally {
      setLoading(false); // End loading
    }
  };
  const handleAllFilter = async (
    per_page,
    searchQuery,
    dateRange,
    page = 0
  ) => {
    if (!dateRange) return;
    setLoading(true);
    const instance = apiCall2({ useFormData: false });

    try {
      const response = await instance.get(GETAUDITTRAIL, {
        params: {
          per_page,
          searchQuery,
          startDate: dateRange[0]?.format("YYYY-MM-DD"), // Format dates
          endDate: dateRange[1]?.format("YYYY-MM-DD"),
          page: page + 1, // Backend might be 1-based, hence adding 1 to the page index
        },
      });

      const sortedAudit = response.data.data.sort(
        (a, b) => new Date(b.date_trans) - new Date(a.date_trans)
      );

      setAudits(sortedAudit);
      setFilteredAudit(sortedAudit);
      setTotalRecords(response.data.pageInfo.total);
    } catch (e) {
      const errorMessage =
        e?.response?.data?.message || "Failed to get all Audit";
      showToastError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  // useEffect(() => {
  //   getAudit();
  // }, []);
  // Update the handleChangePage to directly call handleAllFilter with the correct newPage value
  const handleChangePage = async (_, newPage) => {
    setPage(newPage); // Update page state
    // Fetch data with updated page
    handleAllFilter(rowsPerPage, searchTerm, dateRange, newPage);
  };

  // Modify the handleChangeRowsPerPage similarly
  const handleChangeRowsPerPage = async (event) => {
    const newRowsPerPage = +event.target.value;
    setRowsPerPage(newRowsPerPage);
    setPage(0);
    // Fetch data with updated rowsPerPage and reset to the first page
    handleAllFilter(newRowsPerPage, searchTerm, dateRange, 0);
  };

  // useEffect to load data when page or rowsPerPage changes
  useEffect(() => {
    handleAllFilter(rowsPerPage, searchTerm, dateRange, page);
  }, [rowsPerPage, searchTerm, dateRange, page]);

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

  return (
    <>
      <StyledTableSection1>
        <DateRangeFilter
          value={dateRange}
          handleChange={handleDateRangeFilter}
        />
        <CustomSearchInput
          value={searchTerm}
          handleOnChange={(e) => {
            debouncedSearch(e.target.value);
          }} // Handle search input change
        />
      </StyledTableSection1>
      <Box overflow="auto">
        <StyledTable>
          <TableHead>
            <TableRow>
              <TableCell align="left">S/N</TableCell>
              <TableCell align="left">Message</TableCell>

              <TableCell align="left">Time</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={4} align="center">
                  <CircularProgress />
                </TableCell>
              </TableRow>
            ) : audits.length === 0 ? (
              <TableRow>
                <TableCell colSpan={8} align="center">
                  No data to show
                </TableCell>
              </TableRow>
            ) : (
              audits.map((audit, index) => (
                <TableRow key={index}>
                  <TableCell align="left">
                    {index + 1 + page * rowsPerPage}
                  </TableCell>
                  <TableCell width={"100px"} align="left">
                    {audit.message}
                  </TableCell>
                  <TableCell
                    sx={{ width: "200px", whiteSpace: "nowrap  !important" }}
                    align="left"
                  >
                    {formatDateTime(audit.time)}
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
