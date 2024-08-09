import { useState,useEffect } from "react";
import {
  Box,
  TableRow,
  TableBody,
  TableCell,
  TableHead,
  IconButton,
  TablePagination,
  Icon,
} from "@mui/material";
import DateRangeFilter from "app/components/DateRangeFilter";
import CustomSearchInput from "app/components/SearchInput";
import CustomButton from "app/components/Button";
import { StyledTable, StyledTableSection1 } from "app/views/styles";
import AddReciept from "./add";
import CustomModal from "app/components/CustomModal";
import apiCall2 from "app/utils/apiCall2";
import apiCall from "app/utils/apiCall";
import { GETRECEIPT, DELETERECEIPT } from "app/auth/Constants";
import { showToastError, showToastSuccess } from "app/components/Toast/ToastNotification";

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



export default function RecieptTable() {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [openAddReceipt, setOpenAddReceipt] = useState(false);
  const [openEditReceipt, setOpenEditReceipt] = useState(false);
  const [receipts, setReceipts] = useState([])
  const [loading, setLoading] = useState(false)
  const [selectedReceipt, setSelectedReceipt] = useState(null);
  const [receiptToDelete, setReceiptToDelete] = useState(null)
  const [openConfirmDelete, setOpenConfirmDelete] = useState(false)

  const handleChangePage = (_, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(+event.target.value);
    setPage(0);
  };
  const getReceipts = async () => {
    setLoading(true); // Start loading
    const instance = apiCall2({ useFormData: false });
    try {
      const response = await instance.get(GETRECEIPT);
      setReceipts(response.data.data);
    } catch (e) {
      const errorMessage = e?.response?.data?.message || "Failed to get all Receipts";
      showToastError(errorMessage);
    } finally {
      setLoading(false); // End loading
    }
  };
  useEffect(() => {
    getReceipts();
  }, []);
  const handleCloseModal = () => {
    setOpenAddReceipt(false);
    setOpenEditReceipt(false);
    getReceipts();
  };

  const handleEditReceipt = (receipt) => {
    setSelectedReceipt(receipt);
    setOpenEditReceipt(true);
  };

  const handleDeleteClick = (hostId) => {
    setReceiptToDelete(hostId);
    setOpenConfirmDelete(true);
  };
  const handleConfirmDelete = async () => {
    const instance = apiCall({ useFormData: false });
    try {
      await instance.delete(`${DELETERECEIPT}${receiptToDelete}`);
      showToastSuccess("Host deleted successfully");
      getReceipts(); // Refresh data after deletion
    } catch (e) {
      const errorMessage = e?.response?.data?.message || "Failed to delete receipts";
      showToastError(errorMessage);
    } finally {
      setOpenConfirmDelete(false);
      setReceiptToDelete(null);
    }
  };

  return (
    <>
      <StyledTableSection1>
        <div>
          <DateRangeFilter maxWidth={"250px"} />
          <CustomSearchInput
            maxWidth={"300px"}
            handleOnChange={(e) => {
              console.log(e.target.value);
            }}
          />
          <CustomButton color={"primary"} text={"download csv"} />
        </div>

        <CustomButton
          color={"primary"}
          text={"Add "}
          onClick={() => setOpenAddReceipt(true)}
        />
      </StyledTableSection1>
      <Box overflow="auto">
        <StyledTable>
          <TableHead>
            <TableRow>
              <TableCell align="left">Id</TableCell>
              <TableCell align="left">Name</TableCell>
              <TableCell align="left">Print Logo</TableCell>
              <TableCell align="left">Print Barcode</TableCell>
              <TableCell align="left">Save</TableCell>
              <TableCell width={"20px"}></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {receipts
              .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
              .map((receipt, index) => (
                <TableRow key={index}>
                  <TableCell align="left">{receipt.id}</TableCell>
                  <TableCell align="left">{receipt.name}</TableCell>
                  <TableCell align="left">
                    {receipt.showlogo?.toString()}
                  </TableCell>
                  <TableCell align="left">
                    {receipt.showbarcode?.toString()}
                  </TableCell>
                  <TableCell align="left">{receipt.saveforreceipt?.toString()}</TableCell>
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
                    <IconButton onClick={() => setOpenEditReceipt(true)}>
                      <Icon color="red" fontSize="medium">
                        {"edit"}
                      </Icon>
                    </IconButton>
                    <IconButton>
                      <Icon color="red" fontSize="medium">
                        {"delete"}
                      </Icon>
                    </IconButton>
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
          count={receipts.length}
          onPageChange={handleChangePage}
          rowsPerPageOptions={[5, 10, 25]}
          onRowsPerPageChange={handleChangeRowsPerPage}
          nextIconButtonProps={{ "aria-label": "Next Page" }}
          backIconButtonProps={{ "aria-label": "Previous Page" }}
        />
      </Box>

      <CustomModal
        isModalOpen={openAddReceipt}
        modalWidth={"700px"}
        onCancel={() => setOpenAddReceipt(false)}
        children={
          <>
            <AddReciept />
          </>
        }
      />
      <CustomModal
        isModalOpen={openEditReceipt}
        modalWidth={"700px"}
        onCancel={() => setOpenEditReceipt(false)}
        children={
          <>
            <AddReciept editable={true} />
          </>
        }
      />
    </>
  );
}
