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
import AddBankUser from "./addBankUsers";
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

const bankUser = [
  {
    fullName: "georgina",
    email: "georgina.gbadebo@fcmb.com",
    bank: "FCMB",
    code: "214",
  },
  {
    fullName: "georgina",
    email: "georgina.gbadebo@fcmb.com",
    bank: "FCMB",
    code: "214",
  },
  {
    fullName: "georgina",
    email: "georgina.gbadebo@fcmb.com",
    bank: "FCMB",
    code: "214",
  },
  {
    fullName: "georgina",
    email: "georgina.gbadebo@fcmb.com",
    bank: "FCMB",
    code: "214",
  },
];

export default function BankUsersTable() {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [openAddBankUser, setOpenAddBankUser] = useState(false);
  const [openEditBankUser, setOpenEditBankUser] = useState(false);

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
          text={"ADD BANK USER"}
          onClick={() => setOpenAddBankUser(true)}
        />
      </StyledTableSection1>
      <Box overflow="auto">
        <StyledTable>
          <TableHead>
            <TableRow>
              <TableCell align="left">Full Name</TableCell>
              <TableCell align="left">Email</TableCell>
              <TableCell align="left">Bank</TableCell>
              <TableCell align="left">Code</TableCell>
              <TableCell width={"20px"}></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {bankUser
              .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
              .map((bankUser, index) => (
                <TableRow key={index}>
                  <TableCell align="left">{bankUser.fullName}</TableCell>
                  <TableCell align="left">{bankUser.email}</TableCell>
                  <TableCell align="left">{bankUser.bank}</TableCell>
                  <TableCell align="left">{bankUser.code}</TableCell>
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
                    <IconButton onClick={() => setOpenEditBankUser(true)}>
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
          count={bankUser.length}
          onPageChange={handleChangePage}
          rowsPerPageOptions={[5, 10, 25]}
          onRowsPerPageChange={handleChangeRowsPerPage}
          nextIconButtonProps={{ "aria-label": "Next Page" }}
          backIconButtonProps={{ "aria-label": "Previous Page" }}
        />
      </Box>
      <CustomModal
        isModalOpen={openAddBankUser}
        onCancel={() => setOpenAddBankUser(false)}
        children={
          <>
            <AddBankUser />
          </>
        }
      />

       <CustomModal
        isModalOpen={openEditBankUser}
        onCancel={() => setOpenEditBankUser(false)}
        children={
          <>
            <AddBankUser  editable={true} />
          </>
        }
      />
    </>
  );
}
