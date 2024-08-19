import { useState, useEffect } from "react";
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
import DateRangeFilter from "app/components/DateRangeFilter";
import CustomSearchInput from "app/components/SearchInput";
import CustomButton from "app/components/Button";
import CustomModal from "app/components/CustomModal";
import { StyledTable } from "app/views/styles";
import { StyledTableSection1 } from "app/views/styles";
import { GETTERMINAL } from "app/auth/Constants";
import apiCall2 from "app/utils/apiCall2";
import { showToastError } from "app/components/Toast/ToastNotification";
import { saveAs } from "file-saver";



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

const stock = [
  {
    id: "2",
    serial: "392934932493249",
    model: "k11",
    tid: "232679247",
    version: "1.0.0",
  },
  {
    id: "2",
    serial: "392934932493249",
    model: "k11",
    tid: "232679247",
    version: "1.0.0",
  },
  {
    id: "2",
    serial: "392934932493249",
    model: "k11",
    tid: "232679247",
    version: "1.0.0",
  },
  {
    id: "2",
    serial: "392934932493249",
    model: "k11",
    tid: "232679247",
    version: "1.0.0",
  },
];

export default function StockTable() {
  const [openAddTerminal, setOpenAddTerminal] = useState(false);
  const [openEditTerminal, setOpenEditTerminal] = useState(false);

  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(50);
  const [Terminal, setTerminal] = useState([])
  const [loading, setLoading] = useState(false);
  const [selectedTerminal, setSelectedTerminal] = useState(null); // State to store selected Terminal data
  const [TerminalToDelete, setTerminalToDelete] = useState(null)
  const [openConfirmDelete, setOpenConfirmDelete] = useState(false)
  const [searchTerm, setSearchTerm] = useState("");
  const [dateRange, setDateRange] = useState([null, null]);
  const [filteredTerminal, setFilteredTerminal] = useState([]);

  const getTerminal = async () => {
    setLoading(true); // Start loading
    const instance = apiCall2({ useFormData: false });
    try {
      const response = await instance.get(GETTERMINAL);
      const sortedTerminal = response.data.data.sort(
        (a, b) => new Date(b.datecreated) - new Date(a.datecreated)
      );
      setTerminal(sortedTerminal);
      setFilteredTerminal(sortedTerminal);

    } catch (e) {
      const errorMessage = e?.response?.data?.message || "Failed to get all Terminals";
      showToastError(errorMessage);
    } finally {
      setLoading(false); // End loading
    }
  };
  useEffect(() => {
    getTerminal();
  }, []);

  const [totalrecords, setTotalRecords] = useState(0);

 


 
  const handleAllFilter = async (per_page, searchQuery, dateRange, page = 0) => {
    setLoading(true);
    const instance = apiCall2({ useFormData: false });

    try {
        const response = await instance.get(GETTERMINAL, {
            params: {
              per_page,
                searchQuery,
                startDate: dateRange[0]?.format("YYYY-MM-DD"), // Format dates
                endDate: dateRange[1]?.format("YYYY-MM-DD"),
                page: page + 1, // API might expect a 1-based index for pages
            },
        });

      const sortedTerminal =response.data.data.sort(
        (a, b) => new Date(b.datecreated) - new Date(a.datecreated)
      );
  
      setTerminal(sortedTerminal);
      setFilteredTerminal(sortedTerminal);
      setTotalRecords(response.data.pageInfo.total)


    } catch (e) {
      const errorMessage = e?.response?.data?.message || "Failed to get Terminal";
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
  const generateCSV = (Terminal) => {
    const headers = [
     "S/N",
      "Id",
      "Name",
      "Key",
    ];

    const rows = Terminal.map((Terminal,index) => [
      index + 1,
      Terminal.id,
      Terminal.name,
      Terminal.component1,
    ]);

    const csvContent = [
      headers.join(","),
      ...rows.map((row) => row.join(",")),
    ].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    saveAs(blob, "Terminal.csv");
  };
  const handleCloseModal = () => {
    setOpenAddTerminal(false);
    setOpenEditTerminal(false);
    getTerminal();
  };

  const handleEditTerminal = (key) => {
    setSelectedTerminal(key);
    setOpenEditTerminal(true);
  };

  const handleDeleteClick = (TerminalId) => {
    setTerminalToDelete(TerminalId);
    setOpenConfirmDelete(true);
  };
  const handleConfirmDelete = async () => {
    console.log('hello')
    // const instance = apiCall({ useFormData: false });
    // try {
    //   await instance.delete(`${DELETEKEY}${TerminalToDelete}`);
    //   showToastSuccess( Terminal deleted successfully");
    //   getTerminal(); // Refresh data after deletion
    // } catch (e) {
    //   const errorMessage = e?.response?.data?.message || "Failed to delete Terminal";
    //   showToastError(errorMessage);
    // } finally {
    //   setOpenConfirmDelete(false);
    //   setTerminalToDelete(null);
    // }
  };
 
  return (
    <>
      <StyledTableSection1>
        <div>
            <DateRangeFilter
              maxWidth={"250px"}
              value={dateRange}
              onChange={handleDateRangeFilter}
            />
          <CustomSearchInput
            maxWidth={"300px"}
            handleOnChange={(e) => {
              handleSearch(e.target.value);
            }}
          />
          <CustomButton
          color={"primary"}
          text={"download csv"}
          onClick={() => generateCSV(filteredTerminal)}
        />
        </div>
        <CustomButton
          color={"primary"}
          text={"ADD Terminal"}
          onClick={() => setOpenAddTerminal(true)}
        />
      </StyledTableSection1>
      <Box overflow="auto">
        <StyledTable>
          <TableHead>
            <TableRow>
            <TableCell align="left">S/N</TableCell>
              <TableCell align="left">ID</TableCell>
              <TableCell align="left">Serial</TableCell>
              <TableCell align="left">MID</TableCell>
              <TableCell align="left">Merchant Name</TableCell>
              <TableCell align="left">Profile ID</TableCell>
              <TableCell align="left">Model</TableCell>
              <TableCell align="left">Merchant Address</TableCell>
              <TableCell align="left">MID</TableCell>
              <TableCell align="left">Serial</TableCell>
              <TableCell align="left">Profile ID</TableCell>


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
          ) : Terminal.length === 0 ? (
            <TableRow>
              <TableCell colSpan={4} align="center">
                No data to show
              </TableCell>
            </TableRow>
            ) : (
            filteredTerminal.map((Terminal, index) => (
                <TableRow key={index}>
                  <TableCell align="left">{index + 1 + page * rowsPerPage}</TableCell>
                  <TableCell align="left">{Terminal.id}</TableCell>
                  <TableCell align="left">{Terminal.serialnumber}</TableCell>
                  <TableCell align="left">{Terminal.mid}</TableCell>
                  <TableCell align="left">{Terminal.merchantname}</TableCell>
                  <TableCell align="left">{Terminal.profileid}</TableCell>
                  <TableCell align="left">{Terminal.terminalmodel}</TableCell>
                  <TableCell align="left">{Terminal.merchantaddress}</TableCell>
                  <TableCell align="left">{Terminal.serialnumber}</TableCell>
                  <TableCell align="left">{Terminal.profileid}</TableCell>
                  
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
                    <IconButton onClick={() => handleEditTerminal(Terminal)}>
                    <Icon color="primary" fontSize="medium">
                        {"edit"}
                      </Icon>
                    </IconButton>
                    <IconButton onClick={()=> handleDeleteClick(Terminal.id)}>
                      <Icon color="error" fontSize="medium">
                        {"delete"}
                      </Icon>
                    </IconButton>
                  </TableCell>
                </TableRow>
             ))
            ) 
            }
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
      {/* <CustomModal
        isModalOpen={openAddTerminal}
        onCancel={handleCloseModal} // Close modal on cancel
        children={< AddTerminal onClose={handleCloseModal} />}
      />

      <CustomModal
        isModalOpen={openEditTerminal}
        onCancel={handleCloseModal} // Close modal on cancel
        children={< AddTerminal editable={true} TerminalData={selectedTerminal} onClose={handleCloseModal} />}
        /> */}
       <Dialog
        open={openConfirmDelete}
        onClose={() => setOpenConfirmDelete(false)}
        aria-labelledby="confirm-delete-dialog"
      >
        <DialogTitle id="confirm-delete-dialog">Confirm Delete</DialogTitle>
        <DialogContent>
          Are you sure you want to delete this Terminal?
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