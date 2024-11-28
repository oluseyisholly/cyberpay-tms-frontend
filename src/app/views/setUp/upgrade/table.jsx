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
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
} from "@mui/material";
import dayjs from "dayjs";
import DateRangeFilter from "app/components/DateRangeFilter";
import CustomSearchInput from "app/components/SearchInput";
import CustomButton from "app/components/Button";
import { StyledTable, StyledTableSection1 } from "app/views/styles";
import CustomModal from "app/components/CustomModal";
import { saveAs } from "file-saver";
import {
  showToastError,
  showToastSuccess,
} from "app/components/Toast/ToastNotification";
import AddUpgrade from "./addUpgrade";
import apiCall2 from "app/utils/apiCall2";
import apiCall from "app/utils/apiCall";
import { GETUPGRADE, DELETEUPGRADE } from "app/auth/Constants";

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

export default function UpgradeTable() {
  const [openAddUpgrade, setOpenAddUpgrade] = useState(false);
  const [openEditUpgrade, setOpenEditUpgrade] = useState(false);

  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(50);
  const [Upgrade, setUpgrade] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedUpgrade, setSelectedUpgrade] = useState(null); // State to store selected Upgrade data
  const [UpgradeToDelete, setUpgradeToDelete] = useState(null);
  const [openConfirmDelete, setOpenConfirmDelete] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [dateRange, setDateRange] = useState([dayjs(), dayjs()]);
  const [filteredUpgrade, setFilteredUpgrade] = useState([]);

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
      const response = await instance.get(GETUPGRADE, {
        params: {
          per_page,
          searchQuery,
          startDate: dateRange[0]?.format("YYYY-MM-DD"), // Format dates
          endDate: dateRange[1]?.format("YYYY-MM-DD"),
          page: page + 1, // API might expect a 1-based index for pages
        },
      });

      const sortedupgrade = response.data.data.sort(
        (a, b) => new Date(b.datecreated) - new Date(a.datecreated)
      );

      setUpgrade(sortedupgrade);
      setFilteredUpgrade(sortedupgrade);
      setTotalRecords(response.data.pageInfo.total);
    } catch (e) {
      const errorMessage =
        e?.response?.data?.message || "Failed to get upgrade";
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

  const handleGetAllUpgrade = () => {
    handleAllFilter(rowsPerPage, searchTerm, dateRange, page);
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
  const generateCSV = (Upgrade) => {
    const headers = ["S/N", "Id", "Name", "Key"];

    const rows = Upgrade.map((upgrade, index) => [
      index + 1,
      upgrade.id,
      upgrade.name,
      upgrade.component1,
    ]);

    const csvContent = [
      headers.join(","),
      ...rows.map((row) => row.join(",")),
    ].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    saveAs(blob, "Upgrade.csv");
  };
  const handleCloseModal = () => {
    setOpenAddUpgrade(false);
    setOpenEditUpgrade(false);
  };

  const handleEditUpgrade = (key) => {
    setSelectedUpgrade(key);
    setOpenEditUpgrade(true);
  };

  const handleDeleteClick = (upgradeId) => {
    setUpgradeToDelete(upgradeId);
    setOpenConfirmDelete(true);
  };
  const handleConfirmDelete = async () => {
    const instance = apiCall({ useFormData: false });
    try {
      await instance.delete(`${DELETEUPGRADE}${UpgradeToDelete}`);
      showToastSuccess("Upgrade deleted successfully");
      handleGetAllUpgrade();
    } catch (e) {
      const errorMessage =
        e?.response?.data?.message || "Failed to delete Upgrade";
      showToastError(errorMessage);
    } finally {
      setOpenConfirmDelete(false);
      setUpgradeToDelete(null);
    }
  };
  const handleDownload = async (downloadPath) => {
    const instance = apiCall({ useFormData: false });
    try {
      const response = await instance.get(`${downloadPath}`, {
        responseType: "blob",
      });

      const blob = new Blob([response.data], { type: response.data.type });
      const url = window.URL.createObjectURL(blob);

      // Create a temporary link element
      const link = document.createElement("a");
      link.href = url;

      // Set the download attribute with a filename
      const filename = downloadPath.split("/").pop();
      link.setAttribute("download", filename);

      // Append the link to the body
      document.body.appendChild(link);

      // Trigger the download by programmatically clicking the link
      link.click();

      // Clean up the temporary link and URL
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Error downloading the file:", error);
    }
  };

  return (
    <>
      <StyledTableSection1>
        <div>
          {/* <DateRangeFilter
            maxWidth={"250px"}
            value={dateRange}
            handleChange={handleDateRangeFilter}
          /> */}
          <CustomSearchInput
            maxWidth={"300px"}
            handleOnChange={(e) => {
              handleSearch(e.target.value);
            }}
          />
          {/* <CustomButton
            color={"primary"}
            text={"download csv"}
            onClick={() => generateCSV(filteredUpgrade)}
          /> */}
        </div>
        <CustomButton
          color={"primary"}
          text={"ADD UPGRADE"}
          onClick={() => setOpenAddUpgrade(true)}
        />
      </StyledTableSection1>
      <Box overflow="auto">
        <StyledTable>
          <TableHead>
            <TableRow>
              <TableCell align="left">N</TableCell>
              <TableCell align="left">Brand</TableCell>
              <TableCell align="left">Model</TableCell>
              <TableCell align="left">Version</TableCell>
              <TableCell align="left">Download</TableCell>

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
            ) : Upgrade.length === 0 ? (
              <TableRow>
                <TableCell colSpan={20} align="center">
                  No data to show
                </TableCell>
              </TableRow>
            ) : (
              filteredUpgrade.map((upgrade, index) => (
                <TableRow key={index}>
                  <TableCell align="left">
                    {index + 1 + page * rowsPerPage}
                  </TableCell>
                  <TableCell align="left">{upgrade.brand}</TableCell>
                  <TableCell align="left">{upgrade.model}</TableCell>
                  <TableCell align="left">{upgrade.version}</TableCell>
                  <TableCell align="left">
                    <IconButton
                      onClick={() =>
                        handleDownload(
                          `${
                            process.env.REACT_APP_BASE_URL +
                            "/" +
                            upgrade.download
                          }`
                        )
                      }
                    >
                      <Icon color="primary" fontSize="medium">
                        {"download"}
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
                    {/* <IconButton>
                      <VisibilityIcon />
                    </IconButton> */}
                    {/* <IconButton onClick={() => handleEditUpgrade(upgrade)}>
                    <Icon color="primary" fontSize="medium">
                        {"edit"}
                      </Icon>
                    </IconButton> */}
                    <IconButton onClick={() => handleDeleteClick(upgrade.id)}>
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
        isModalOpen={openAddUpgrade}
        onCancel={handleCloseModal} // Close modal on cancel
        children={
          <AddUpgrade
            onClose={handleCloseModal}
            handleGetAllUpgrade={handleGetAllUpgrade}
          />
        }
      />

      {/* <CustomModal
        isModalOpen={openEditUpgrade}
        onCancel={handleCloseModal} // Close modal on cancel
        children={< AddUpgrade editable={true} upgradeData={selectedUpgrade} onClose={handleCloseModal} />}
        /> */}
      <Dialog
        open={openConfirmDelete}
        onClose={() => setOpenConfirmDelete(false)}
        aria-labelledby="confirm-delete-dialog"
      >
        <DialogTitle id="confirm-delete-dialog">Confirm Delete</DialogTitle>
        <DialogContent>
          Are you sure you want to delete this Upgrade?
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
