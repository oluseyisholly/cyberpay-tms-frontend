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
import { StyledTable } from "app/views/styles";



const terminal = [
  {
    id: "2",
    Tid: "32143",
    sn: "324934",
    profile: "058",
    phone: "0814655-397",
    simSerial: '77009-23723-90',
    blocked: 'false'
  },
  {
    id: "2",
    Tid: "32143",
    sn: "324934",
    profile: "058",
    phone: "0814655-397",
    simSerial: '77009-23723-90',
    blocked: 'false'
  },
  {
    id: "2",
    Tid: "32143",
    sn: "324934",
    profile: "058",
    phone: "0814655-397",
    simSerial: '77009-23723-90',
    blocked: 'false'
  },
  {
    id: "2",
    Tid: "32143",
    sn: "324934",
    profile: "058",
    phone: "0814655-397",
    simSerial: '77009-23723-90',
    blocked: 'false'
  },
  {
    id: "2",
    Tid: "32143",
    sn: "324934",
    profile: "058",
    phone: "0814655-397",
    simSerial: '77009-23723-90',
    blocked: 'false'
  },
  {
    id: "2",
    Tid: "32143",
    sn: "324934",
    profile: "058",
    phone: "0814655-397",
    simSerial: '77009-23723-90',
    blocked: 'false'
  },
  {
    id: "2",
    Tid: "32143",
    sn: "324934",
    profile: "058",
    phone: "0814655-397",
    simSerial: '77009-23723-90',
    blocked: 'false'
  },
  {
    id: "2",
    Tid: "32143",
    sn: "324934",
    profile: "058",
    phone: "0814655-397",
    simSerial: '77009-23723-90',
    blocked: 'false'
  },
  
];

export default function TerminalTable() {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  const handleChangePage = (_, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(+event.target.value);
    setPage(0);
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
        <DateRangeFilter maxWidth={"250px"} />
        <CustomSearchInput
          maxWidth={"300px"}
          handleOnChange={(e) => {
            console.log(e.target.value);
          }}
        />
        <CustomButton color={"primary"} text={"download csv"} />
      </Box>
      <Box overflow="auto">
        <StyledTable>
          <TableHead>
            <TableRow>
              <TableCell align="left">Id</TableCell>
              <TableCell align="left">Tid</TableCell>
              <TableCell align="left">sn</TableCell>
              <TableCell align="left">profile</TableCell>
              <TableCell align="left">phone</TableCell>
              <TableCell align="left">Sim Serial</TableCell>
              <TableCell align="left">Blocked</TableCell>
              <TableCell width={"20px"}></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {terminal
              .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
              .map((terminal, index) => (
                <TableRow key={index}>
                  <TableCell align="left">{terminal.id}</TableCell>
                  <TableCell align="left">{terminal.Tid}</TableCell>
                  <TableCell align="left">{terminal.sn}</TableCell>
                  <TableCell align="left">{terminal.profile}</TableCell>
                  <TableCell align="left">{terminal.phone}</TableCell>
                  <TableCell align="left">{terminal.simSerial}</TableCell>
                  <TableCell align="left">{terminal.blocked}</TableCell>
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
          count={terminal.length}
          onPageChange={handleChangePage}
          rowsPerPageOptions={[5, 10, 25]}
          onRowsPerPageChange={handleChangeRowsPerPage}
          nextIconButtonProps={{ "aria-label": "Next Page" }}
          backIconButtonProps={{ "aria-label": "Previous Page" }}
        />
      </Box>
    </>
  );
}
