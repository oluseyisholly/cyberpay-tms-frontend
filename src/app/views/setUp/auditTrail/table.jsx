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

const auditTrails = [
  {
    time: "2024-04-01",
    message: "Audit page visited by olusola",
  },
  {
    time: "2024-04-01",
    message: "Audit page visited by olusola",
  },
  {
    time: "2024-04-01",
    message: "Audit page visited by olusola",
  },
];

export default function AuditTrailsTable() {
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
              <TableCell align="left">Time</TableCell>
              <TableCell align="left">Message</TableCell>
              <TableCell width={"20px"}></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {auditTrails
              .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
              .map((auditTrails, index) => (
                <TableRow key={index}>
                  <TableCell align="left">{auditTrails?.time}</TableCell>
                  <TableCell align="left">{auditTrails?.message}</TableCell>
                </TableRow>
              ))}
          </TableBody>
        </StyledTable>

        <TablePagination
          sx={{ px: 2 }}
          page={page}
          component="div"
          rowsPerPage={rowsPerPage}
          count={auditTrails.length}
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
