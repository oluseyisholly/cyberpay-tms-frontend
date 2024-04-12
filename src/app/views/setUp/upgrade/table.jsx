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
import AddUpgrade from "./addUpgrade";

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

const upgrade = [
  {
    brand: "HORIZONPAY",
    model: "Model",
    version: "version",
    download: "Download",
  },
  {
    brand: "HORIZONPAY",
    model: "Model",
    version: "version",
    download: "Download",
  },
  {
    brand: "HORIZONPAY",
    model: "Model",
    version: "version",
    download: "Download",
  },
  {
    brand: "HORIZONPAY",
    model: "Model",
    version: "version",
    download: "Download",
  },
  {
    brand: "HORIZONPAY",
    model: "Model",
    version: "version",
    download: "Download",
  },
  {
    brand: "HORIZONPAY",
    model: "Model",
    version: "version",
    download: "Download",
  },
];

export default function UpgradeTable() {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [openAddUpgrade, setOpenAddUpgrade] = useState(false);
  const [openEditUpgrade, setOpenEditUpgrade] = useState(false);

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
          text={"ADD Upgrade "}
          onClick={() => setOpenAddUpgrade(true)}
        />
      </StyledTableSection1>
      <Box overflow="auto">
        <StyledTable>
          <TableHead>
            <TableRow>
              <TableCell align="left">Brand</TableCell>
              <TableCell align="left">Model</TableCell>
              <TableCell align="left">Version</TableCell>
              <TableCell align="left">Download </TableCell>
              <TableCell width={"20px"}></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {upgrade
              .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
              .map((user, index) => (
                <TableRow key={index}>
                  <TableCell align="left">{user.brand}</TableCell>
                  <TableCell align="left">{user.model}</TableCell>
                  <TableCell align="left">{user.version}</TableCell>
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
                    <IconButton onClick={() => setOpenEditUpgrade(true)}>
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
          count={upgrade.length}
          onPageChange={handleChangePage}
          rowsPerPageOptions={[5, 10, 25]}
          onRowsPerPageChange={handleChangeRowsPerPage}
          nextIconButtonProps={{ "aria-label": "Next Page" }}
          backIconButtonProps={{ "aria-label": "Previous Page" }}
        />
      </Box>
      <CustomModal
        isModalOpen={openAddUpgrade}
        onCancel={() => setOpenAddUpgrade(false)}
        children={
          <>
            <AddUpgrade />
          </>
        }
      />

      <CustomModal
        isModalOpen={openEditUpgrade}
        onCancel={() => setOpenEditUpgrade(false)}
        children={
          <>
            <AddUpgrade editable={true} />
          </>
        }
      />
    </>
  );
}
