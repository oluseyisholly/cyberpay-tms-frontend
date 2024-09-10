import { useState,useEffect } from "react";
import {
  Box,
  TableRow,
  TableBody,
  TableCell,
  TableHead,
  TablePagination,
  CircularProgress,
} from "@mui/material";
import DateRangeFilter from "app/components/DateRangeFilter";
import CustomSearchInput from "app/components/SearchInput";
import CustomButton from "app/components/Button";
import { StyledTable, StyledTableSection1 } from "app/views/styles";
import apiCallForMerchant2 from "app/utils/merchantapicall2";
import { GETMERCHANTTERMINALSTATE, GETMERCHANTTERMINALSTATEREPORT} from "app/auth/Constants";
import { showToastError} from "app/components/Toast/ToastNotification";
import { saveAs } from "file-saver";
export default function CallHomeTable() {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(50);
 
  const [CallHome, setCallHome] = useState([])
  const [loading, setLoading] = useState(false)
 
  const [filteredCallHome, setFilteredCallHome] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [dateRange, setDateRange] = useState([null, null]);
  const [totalrecords, setTotalRecords] = useState(0);



 
  const getCallHome = async () => {
    setLoading(true); // Start loading
    const instance = apiCallForMerchant2({ useFormData: false });
    try {
      const response = await instance.get(GETMERCHANTTERMINALSTATE);
      setCallHome(response.data.data);
    } catch (e) {
      const errorMessage = e?.response?.data?.message || "Failed to get all CallHome";
      showToastError(errorMessage);
    } finally {
      setLoading(false); // End loading
    }
  };
  useEffect(() => {
    getCallHome();
  }, []);
  const handleAllFilter = async (per_page, searchQuery, dateRange, page = 0) => {
    setLoading(true);
    const instance = apiCallForMerchant2({ useFormData: false });

    try {
        const response = await instance.get(GETMERCHANTTERMINALSTATE, {
            params: {
              per_page,
                searchQuery,
                startDate: dateRange[0]?.format("YYYY-MM-DD"), // Format dates
                endDate: dateRange[1]?.format("YYYY-MM-DD"),
                page: page + 1, // API might expect a 1-based index for pages
            },
        });

        const sortedCallhome = response.data.data.sort(
            (a, b) => new Date(b.date_trans) - new Date(a.date_trans)
        );

        setCallHome(sortedCallhome);
        setFilteredCallHome(sortedCallhome);
        setTotalRecords(response.data.pageInfo.total)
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
  const instance = apiCallForMerchant2({ useFormData: false });
  try {
    const response = await instance.get(GETMERCHANTTERMINALSTATEREPORT, {
      responseType: 'blob', // This is important for binary data
    });

    const blob = new Blob([response.data], { type: response.headers['content-type'] });
    const url = window.URL.createObjectURL(blob);

    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'report.xlsx'); 

    document.body.appendChild(link);
    link.click();
    link.remove();
  } catch (error) {
    showToastError('Failed to download the file');
  }
};


// Function to generate CSV content
const generateCSV = (data) => {
  const headers = [
    "S/N",
    "Id",
    "Name",
    "Interval",
    "IP",
    "Port",
    "Download Time",
    "Available",
    "Added By",
    "Date Created",
    "Name Created",
    "Date Modified",
    "Name Modified",
  ];

  const csvRows = data.map((row, index) => [
    index + 1,
    row.id,
    row.name,
    row.interval,
    row.ip,
    row.port,
    row.remotedownloadtime,
    row.ifavailable,
    row.addedby,
    row.datecreated,
    row.namecreated,
    row.datemodified,
    row.namemodified,
  ]);

  // Join headers and data with newlines
  const csvString = [headers.join(","), ...csvRows.map((row) => row.join(","))].join("\n");

  return csvString;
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
          value={searchTerm}
          handleOnChange={(e) => handleSearch(e.target.value)} // Handle search input change
        />
          <CustomButton color={"primary"} text={"Download CSV"} onClick={HandleDownloadCSV} /> {/* CSV Button */}
          </div>

      </StyledTableSection1>
      <Box overflow="auto">
        <StyledTable>
          <TableHead>
            <TableRow>
            <TableCell align="left">S/N</TableCell>
              <TableCell align="left">Id</TableCell>
              <TableCell align="left">Name</TableCell>
              <TableCell align="left">Interval</TableCell>
              <TableCell align="left">IP</TableCell>
              <TableCell align="left">Port</TableCell>
              <TableCell align="left">Download Time</TableCell>
              <TableCell align="left">Available</TableCell>
              <TableCell align="left">Added By</TableCell>
              <TableCell align="left">Date Created</TableCell>
              <TableCell align="left">Name Created</TableCell>
              <TableCell align="left">Date Modified</TableCell>
              <TableCell align="left">Name Modified</TableCell>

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
            ) : CallHome.length === 0 ? (
              <TableRow>
                <TableCell colSpan={4} align="center">
                  No data to show
                </TableCell>
              </TableRow>
              ):
            (filteredCallHome.map((receipt, index) => (
                <TableRow key={index}>                  <TableCell align="left">{index + 1 + page * rowsPerPage}</TableCell>
                  <TableCell align="left">{receipt.id}</TableCell>
                  <TableCell align="left">
                    {receipt.name}
                  </TableCell>
                  <TableCell align="left">{receipt.interval}</TableCell>
                  <TableCell align="left">{receipt.ip}</TableCell> 
                  <TableCell align="left">{receipt.port}</TableCell>
                  <TableCell align="left">{receipt.remotedownloadtime}</TableCell>
                  <TableCell align="left">{receipt.ifavailable}</TableCell>
                  <TableCell align="left">{receipt.addedby}</TableCell>
                  <TableCell align="left">{receipt.datecreated}</TableCell>
                  <TableCell align="left">{receipt.namecreated}</TableCell>
                  <TableCell align="left">{receipt.datemodified}</TableCell>
                  <TableCell align="left">{receipt.namemodified}</TableCell>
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
              )))}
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
