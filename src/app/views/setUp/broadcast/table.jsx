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
import AddBroadCast from "./addBroadCast";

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

const broadcast = [
  {
    destinationIp: "174.142.93.40",
    destinationPort: "9091",
    protocol: "http://",
    url: "/api/FCMBRecieverSender/GetTransaction",
  },
  {
    destinationIp: "174.142.93.40",
    destinationPort: "9091",
    protocol: "http://",
    url: "/api/FCMBRecieverSender/GetTransaction",
  },
  {
    destinationIp: "174.142.93.40",
    destinationPort: "9091",
    protocol: "http://",
    url: "/api/FCMBRecieverSender/GetTransaction",
  },
  {
    destinationIp: "174.142.93.40",
    destinationPort: "9091",
    protocol: "http://",
    url: "/api/FCMBRecieverSender/GetTransaction",
  },
  {
    destinationIp: "174.142.93.40",
    destinationPort: "9091",
    protocol: "http://",
    url: "/api/FCMBRecieverSender/GetTransaction",
  },
  {
    destinationIp: "174.142.93.40",
    destinationPort: "9091",
    protocol: "http://",
    url: "/api/FCMBRecieverSender/GetTransaction",
  },
  {
    destinationIp: "174.142.93.40",
    destinationPort: "9091",
    protocol: "http://",
    url: "/api/FCMBRecieverSender/GetTransaction",
  },
  {
    destinationIp: "174.142.93.40",
    destinationPort: "9091",
    protocol: "http://",
    url: "/api/FCMBRecieverSender/GetTransaction",
  },
];

export default function BroadcastTable() {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [openAddBroadCast, setOpenAddBroadCast] = useState(false);
  const [openEditBroadCast, setOpenEditBroadCast] = useState(false);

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
          text={"ADD"}
          onClick={() => setOpenAddBroadCast(true)}
        />
      </StyledTableSection1>
      <Box overflow="auto">
        <StyledTable>
          <TableHead>
            <TableRow>
              <TableCell align="left">Destination Ip</TableCell>
              <TableCell align="left">Destination Port</TableCell>
              <TableCell align="left">Protocol</TableCell>
              <TableCell align="left">Url </TableCell>
              <TableCell width={"20px"}></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {broadcast
              .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
              .map((broadcast, index) => (
                <TableRow key={index}>
                  <TableCell align="left">{broadcast.destinationIp}</TableCell>
                  <TableCell align="left">
                    {broadcast.destinationPort}
                  </TableCell>
                  <TableCell align="left">{broadcast.protocol}</TableCell>
                  <TableCell align="left">{broadcast.url}</TableCell>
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
                    <IconButton onClick={() => setOpenEditBroadCast(true)}>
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
          count={broadcast.length}
          onPageChange={handleChangePage}
          rowsPerPageOptions={[5, 10, 25]}
          onRowsPerPageChange={handleChangeRowsPerPage}
          nextIconButtonProps={{ "aria-label": "Next Page" }}
          backIconButtonProps={{ "aria-label": "Previous Page" }}
        />
      </Box>
      <CustomModal
        modalWidth={"700px"}
        isModalOpen={openAddBroadCast}
        onCancel={() => setOpenAddBroadCast(false)}
        children={
          <>
            <AddBroadCast />
          </>
        }
      />

      <CustomModal
        modalWidth={"700px"}
        isModalOpen={openEditBroadCast}
        onCancel={() => setOpenEditBroadCast(false)}
        children={
          <>
            <AddBroadCast editable={true} />
          </>
        }
      />
    </>
  );
}
