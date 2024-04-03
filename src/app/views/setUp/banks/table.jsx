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
  styled,
} from "@mui/material";
import DateRangeFilter from "app/components/DateRangeFilter";
import CustomSearchInput from "app/components/SearchInput";
import CustomButton from "app/components/Button";
import { StyledTable } from "app/views/styles";
import CustomModal from "app/components/CustomModal";
import AddBank from "./addBank";

const bank = [
  {
    id: "2",
    name: "GTB",
    code: "058",
  },
  {
    id: "2",
    name: "GTB",
    code: "058",
  },
  {
    id: "2",
    name: "GTB",
    code: "058",
  },
  {
    id: "2",
    name: "GTB",
    code: "058",
  },
  {
    id: "2",
    name: "GTB",
    code: "058",
  },
  {
    id: "2",
    name: "GTB",
    code: "058",
  },
];

export default function BankTable() {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [openAddBank, setOpenAddBank] = useState(false);
  const [openEditBank, setOpenEditBank] = useState(false);


  const handleChangePage = (_, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(+event.target.value);
    setPage(0);
  };

  const StyledTableSection1 = styled("section")(({ theme }) => ({
    paddingBlock: "30px",
    display: "flex",
    gap: "20px",
    alignItems: "center",
    justifyContent: "space-between",
    flexWrap: "wrap",
    width: "100%",
    "& > div": {
      display: "flex",
      gap: "12px",
    },
  }));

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
          <CustomButton color={"primary"} text={"downoad csv"} />
        </div>

        <CustomButton
          color={"primary"}
          text={"ADD BANK"}
          onClick={() => setOpenAddBank(true)}
        />
      </StyledTableSection1>
      <Box overflow="auto">
        <StyledTable>
          <TableHead>
            <TableRow>
              <TableCell align="left">Id</TableCell>
              <TableCell align="left">Name</TableCell>
              <TableCell align="left">Code</TableCell>
              <TableCell width={"20px"}></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {bank
              .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
              .map((bank, index) => (
                <TableRow key={index}>
                  <TableCell align="left">{bank.id}</TableCell>
                  <TableCell align="left">{bank.name}</TableCell>
                  <TableCell align="left">{bank.code}</TableCell>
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
                    <IconButton onClick={() => setOpenEditBank(true)}>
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
          count={bank.length}
          onPageChange={handleChangePage}
          rowsPerPageOptions={[5, 10, 25]}
          onRowsPerPageChange={handleChangeRowsPerPage}
          nextIconButtonProps={{ "aria-label": "Next Page" }}
          backIconButtonProps={{ "aria-label": "Previous Page" }}
        />
      </Box>
      <CustomModal
        isModalOpen={openAddBank}
        onCancel={() => setOpenAddBank(false)}
        children={
          <>
            <AddBank />
          </>
        }
      />

      <CustomModal
        isModalOpen={openEditBank}
        onCancel={() => setOpenEditBank(false)}
        
        children={
          <>
            <AddBank editable={true} />
          </>
        }
      />
    </>
  );
}
