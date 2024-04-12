import { useState } from "react";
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

const reciept = [
  {
    id: "1",
    name: "RECIEPT",
    printLogo: true,
    printBarCode: false,
    save: true,
  },
  {
    id: "1",
    name: "RECIEPT",
    printLogo: true,
    printBarCode: false,
    save: true,
  },
  {
    id: "1",
    name: "RECIEPT",
    printLogo: true,
    printBarCode: false,
    save: true,
  },
];

export default function RecieptTable() {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [openAddReciept, setOpenAddReciept] = useState(false);
  const [openEditReciept, setOpenEditReciept] = useState(false);

  const handleChangePage = (_, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(+event.target.value);
    setPage(0);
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
          onClick={() => setOpenAddReciept(true)}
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
            {reciept
              .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
              .map((reciept, index) => (
                <TableRow key={index}>
                  <TableCell align="left">{reciept.id}</TableCell>
                  <TableCell align="left">{reciept.name}</TableCell>
                  <TableCell align="left">
                    {reciept.printLogo?.toString()}
                  </TableCell>
                  <TableCell align="left">
                    {reciept.printBarCode?.toString()}
                  </TableCell>
                  <TableCell align="left">{reciept.save?.toString()}</TableCell>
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
                    <IconButton onClick={() => setOpenEditReciept(true)}>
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
          count={reciept.length}
          onPageChange={handleChangePage}
          rowsPerPageOptions={[5, 10, 25]}
          onRowsPerPageChange={handleChangeRowsPerPage}
          nextIconButtonProps={{ "aria-label": "Next Page" }}
          backIconButtonProps={{ "aria-label": "Previous Page" }}
        />
      </Box>

      <CustomModal
        isModalOpen={openAddReciept}
        modalWidth={"700px"}
        onCancel={() => setOpenAddReciept(false)}
        children={
          <>
            <AddReciept />
          </>
        }
      />
      <CustomModal
        isModalOpen={openEditReciept}
        modalWidth={"700px"}
        onCancel={() => setOpenEditReciept(false)}
        children={
          <>
            <AddReciept editable={true} />
          </>
        }
      />
    </>
  );
}
