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
import CustomModal from "app/components/CustomModal";
import AddLogo from "./addLogo";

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

const logo = [
  {
    bankName: "FCMB",
    forReciept: "YES",
    version: "version",
    download: "Download",
  },
  {
    bankName: "FCMB",
    forReciept: "YES",
    version: "version",
    download: "Download",
  },
  {
    bankName: "FCMB",
    forReciept: "YES",
    version: "version",
    download: "Download",
  },
  {
    bankName: "FCMB",
    forReciept: "YES",
    version: "version",
    download: "Download",
  },
  {
    bankName: "FCMB",
    forReciept: "YES",
    version: "version",
    download: "Download",
  },
  {
    bankName: "FCMB",
    forReciept: "YES",
    version: "version",
    download: "Download",
  },
];

export default function UpgradeTable() {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [openAddLogo, setOpenAddLogo] = useState(false);
  const [openEditLogo, setOpenEditLogo] = useState(false);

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
          text={"Add Logo "}
          onClick={() => setOpenAddLogo(true)}
        />
      </StyledTableSection1>
      <Box overflow="auto">
        <StyledTable>
          <TableHead>
            <TableRow>
              <TableCell align="left">Bank Name</TableCell>
              <TableCell align="left">For Reciept</TableCell>
              <TableCell align="left">Version</TableCell>
              <TableCell align="left">Download </TableCell>
              <TableCell width={"20px"}></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {logo
              .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
              .map((logo, index) => (
                <TableRow key={index}>
                  <TableCell align="left">{logo.bankName}</TableCell>
                  <TableCell align="left">{logo.forReciept}</TableCell>
                  <TableCell align="left">{logo.version}</TableCell>
                  <TableCell align="left">
                    <IconButton>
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
                    {/* <IconButton>
                      <VisibilityIcon />
                    </IconButton> */}
                    <IconButton onClick={() => setOpenEditLogo(true)}>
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
          count={logo.length}
          onPageChange={handleChangePage}
          rowsPerPageOptions={[5, 10, 25]}
          onRowsPerPageChange={handleChangeRowsPerPage}
          nextIconButtonProps={{ "aria-label": "Next Page" }}
          backIconButtonProps={{ "aria-label": "Previous Page" }}
        />
      </Box>
      <CustomModal
        isModalOpen={openAddLogo}
        onCancel={() => setOpenAddLogo(false)}
        children={
          <>
            <AddLogo />
          </>
        }
      />
      <CustomModal
        isModalOpen={openEditLogo}
        onCancel={() => setOpenEditLogo(false)}
        children={
          <>
            <AddLogo editable={true}/>
          </>
        }
      />
    </>
  );
}
