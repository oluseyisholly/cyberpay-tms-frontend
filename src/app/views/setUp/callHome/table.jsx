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
import AddCallHome from "./addCallHome";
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

const callHomeSetup = [
  {
    id: "2",
    name: "Test",
    ip: "196.6.103.18",
    port: "5030",
    interval: "5",
  },
  {
    id: "2",
    name: "Test",
    ip: "196.6.103.18",
    port: "5030",
    interval: "5",
  },
  {
    id: "2",
    name: "Test",
    ip: "196.6.103.18",
    port: "5030",
    interval: "5",
  },
  {
    id: "2",
    name: "Test",
    ip: "196.6.103.18",
    port: "5030",
    interval: "5",
  },
  {
    id: "2",
    name: "Test",
    ip: "196.6.103.18",
    port: "5030",
    interval: "5",
  },
  {
    id: "2",
    name: "Test",
    ip: "196.6.103.18",
    port: "5030",
    interval: "5",
  },
  {
    id: "2",
    name: "Test",
    ip: "196.6.103.18",
    port: "5030",
    interval: "5",
  },
  {
    id: "2",
    name: "Test",
    ip: "196.6.103.18",
    port: "5030",
    interval: "5",
  },
];

export default function CallHomeSetupTable() {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [openAddCallHome, setOpenAddCallHome] = useState(false);
  const [openEditCallHome, setOpenEditCallHome] = useState(false);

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
          text={"ADD CALL HOME"}
          onClick={() => setOpenAddCallHome(true)}
        />
      </StyledTableSection1>
      <Box overflow="auto">
        <StyledTable>
          <TableHead>
            <TableRow>
              <TableCell align="left">Id</TableCell>
              <TableCell align="left">Name</TableCell>
              <TableCell align="left">Ip</TableCell>
              <TableCell align="left">Port </TableCell>
              <TableCell align="left">Intervals </TableCell>
              <TableCell width={"20px"}></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {callHomeSetup
              .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
              .map((callHomeSetup, index) => (
                <TableRow key={index}>
                  <TableCell align="left">{callHomeSetup.id}</TableCell>
                  <TableCell align="left">{callHomeSetup.name}</TableCell>
                  <TableCell align="left">{callHomeSetup.ip}</TableCell>
                  <TableCell align="left">{callHomeSetup.port}</TableCell>
                  <TableCell align="left">{callHomeSetup.interval}</TableCell>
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
                    <IconButton>
                      <Icon onClick={() => setOpenEditCallHome(true)} color="red" fontSize="medium">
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
          count={callHomeSetup.length}
          onPageChange={handleChangePage}
          rowsPerPageOptions={[5, 10, 25]}
          onRowsPerPageChange={handleChangeRowsPerPage}
          nextIconButtonProps={{ "aria-label": "Next Page" }}
          backIconButtonProps={{ "aria-label": "Previous Page" }}
        />
      </Box>
      <CustomModal
        isModalOpen={openAddCallHome}
        onCancel={() => setOpenAddCallHome(false)}
        children={
          <>
            <AddCallHome />
          </>
        }
      />

      <CustomModal
        isModalOpen={openEditCallHome}
        onCancel={() => setOpenEditCallHome(false)}
        children={
          <>
            <AddCallHome editable={true} />
          </>
        }
      />
    </>
  );
}
