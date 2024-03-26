import { useState } from "react";
import {
  Box,
  //   Icon,
  Table,
  styled,
  TableRow,
  TableBody,
  TableCell,
  TableHead,
  IconButton,
  TablePagination,
  TextField,
  InputAdornment,
} from "@mui/material";
import VisibilityIcon from "@mui/icons-material/Visibility";
import DateRangeFilter from "app/components/DateRangeFilter";
import { MatxSearchBox } from "app/components";
import CustomSearchInput from "app/components/SearchInput";
import CustomButton from "app/components/Button";

// STYLED COMPONENT
const StyledTable = styled(Table)(() => ({
  whiteSpace: "pre",
  minWidth: "1500px",
  "& thead": {
    "& tr": {
      "& th": {
        paddingInline: '20px',
        fontSize: "14px",
        wordBreak: "normal",
      },
    },
  },
  "& tbody": {
    "& tr": {
      "& td": {
        paddingInline: '20px',
        textTransform: "capitalize",
        whiteSpace: "nowrap",
        overflow: "hidden",
        textOverflow: "ellipsis",
      },
    },
  },
}));

const callHomedata = [
  {
    id: '273009',
    tid: "20576GTO",
    cellStation: "None",
    hasBattery: "2214LA900595014",
    printer: "true",
    softwareVersion: "1.0.1",
    manufacturer: "HORIZONPAY",
    model: "000000",
    batteryLevel: "true",
    merchantName: "k11",
    chargedStatus: "Not Charging",
    serialNumber: "98211206905820",
    comms: "WIFI",
    dataTimeStamp: "2024-01-30T23:00:00.000Z",
    geoLocation: "6.907804_7.424117",
  },
  {
    id: '273009',
    tid: "20576GTO",
    cellStation: "None",
    hasBattery: "2214LA900595014",
    printer: "true",
    softwareVersion: "1.0.1",
    manufacturer: "HORIZONPAY",
    model: "000000",
    batteryLevel: "true",
    merchantName: "k11",
    chargedStatus: "Not Charging",
    serialNumber: "98211206905820",
    comms: "WIFI",
    dataTimeStamp: "2024-01-30T23:00:00.000Z",
    geoLocation: "6.907804_7.424117",
  },
  {
    id: '273009',
    tid: "20576GTO",
    cellStation: "None",
    hasBattery: "2214LA900595014",
    printer: "true",
    softwareVersion: "1.0.1",
    manufacturer: "HORIZONPAY",
    model: "000000",
    batteryLevel: "true",
    merchantName: "k11",
    chargedStatus: "Not Charging",
    serialNumber: "98211206905820",
    comms: "WIFI",
    dataTimeStamp: "2024-01-30T23:00:00.000Z",
    geoLocation: "6.907804_7.424117",
  },
  {
    id: '273009',
    tid: "20576GTO",
    cellStation: "None",
    hasBattery: "2214LA900595014",
    printer: "true",
    softwareVersion: "1.0.1",
    manufacturer: "HORIZONPAY",
    model: "000000",
    batteryLevel: "true",
    merchantName: "k11",
    chargedStatus: "Not Charging",
    serialNumber: "98211206905820",
    comms: "WIFI",
    dataTimeStamp: "2024-01-30T23:00:00.000Z",
    geoLocation: "6.907804_7.424117",
  },
  {
    id: '273009',
    tid: "20576GTO",
    cellStation: "None",
    hasBattery: "2214LA900595014",
    printer: "true",
    softwareVersion: "1.0.1",
    manufacturer: "HORIZONPAY",
    model: "000000",
    batteryLevel: "true",
    merchantName: "k11",
    chargedStatus: "Not Charging",
    serialNumber: "98211206905820",
    comms: "WIFI",
    dataTimeStamp: "2024-01-30T23:00:00.000Z",
    geoLocation: "6.907804_7.424117",
  },

];

export default function CallHomeTable() {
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
        <CustomButton text={"download csv"} />
      </Box>
      <Box overflow="auto">
        <StyledTable>
          <TableHead>
            <TableRow>
              <TableCell align="left">Id</TableCell>
              <TableCell align="left">Tid</TableCell>
              <TableCell align="left">Cell Station</TableCell>
              <TableCell align="left">Has Battery</TableCell>
              <TableCell align="left">Print</TableCell>
              <TableCell align="left">Software Version</TableCell>
              <TableCell align="left">Manufacturer</TableCell>
              <TableCell align="left">Model</TableCell>
              <TableCell align="left">Battery Level</TableCell>
              <TableCell align="left">Merchant Name</TableCell>
              <TableCell align="left">Charged Status</TableCell>
              <TableCell align="left">Serial Number</TableCell>
              <TableCell align="left">Comms</TableCell>
              <TableCell align="left">Date/Time Stamp</TableCell>
              <TableCell align="left">Geo Location</TableCell>
              <TableCell align="left"></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {callHomedata
              .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
              .map((callHome, index) => (
                <TableRow key={index}>
                  <TableCell align="left">{callHome.id}</TableCell>
                  <TableCell align="left">{callHome.tid}</TableCell>
                  <TableCell align="left">{callHome.cellStation}</TableCell>
                  <TableCell align="left">{callHome.hasBattery}</TableCell>
                  <TableCell align="left">{callHome.printer}</TableCell>
                  <TableCell align="left">{callHome.softwareVersion}</TableCell>
                  <TableCell align="left">{callHome.manufacturer}</TableCell>
                  <TableCell align="left">{callHome.model}</TableCell>
                  <TableCell align="left">
                    {callHome.batteryLevel}
                  </TableCell>
                  <TableCell align="left">{callHome.merchantName}</TableCell>
                  <TableCell align="left">{callHome.chargedStatus}</TableCell>
                  <TableCell align="left">{callHome.serialNumber}</TableCell>
                  <TableCell align="left">{callHome.comms}</TableCell>
                  <TableCell align="left">{callHome.dataTimeStamp}</TableCell>
                  <TableCell align="left">{callHome.geoLocation}</TableCell>
                  <TableCell align="right">
                    <IconButton>
                      <VisibilityIcon />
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
          count={callHomedata.length}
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
