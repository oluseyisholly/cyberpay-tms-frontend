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
              <TableCell align="left">Serial</TableCell>
              <TableCell align="left">Model</TableCell>
              <TableCell align="left">Tid</TableCell>
              <TableCell align="left">Version</TableCell>
              <TableCell width={"20px"}></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {stock
              .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
              .map((stock, index) => (
                <TableRow key={index}>
                  <TableCell align="left">{stock.id}</TableCell>
                  <TableCell align="left">{stock.serial}</TableCell>
                  <TableCell align="left">{stock.model}</TableCell>
                  <TableCell align="left">{stock.tid}</TableCell>
                  <TableCell align="left">{stock.version}</TableCell>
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
          count={stock.length}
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
