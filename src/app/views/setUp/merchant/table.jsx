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


const merchant = [
  {
    id: "1",
    fullname: "TMS Merchant",
    email: "tmsmerchant@gmail.com",
    businessName: "TMS Merchant",
    nin: "",
    bvn: "123",
    merchantId: "0000",
    status: "approved",
  },
  {
    id: "1",
    fullname: "TMS Merchant",
    email: "tmsmerchant@gmail.com",
    businessName: "TMS Merchant",
    nin: "",
    bvn: "123",
    merchantId: "0000",
    status: "approved",
  },
  {
    id: "1",
    fullname: "TMS Merchant",
    email: "tmsmerchant@gmail.com",
    businessName: "TMS Merchant",
    nin: "",
    bvn: "123",
    merchantId: "0000",
    status: "approved",
  },
];

export default function MerchantTable() {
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
              <TableCell align="left">Full Name</TableCell>
              <TableCell align="left">Email</TableCell>
              <TableCell align="left">Business Name</TableCell>
              <TableCell align="left">NIN</TableCell>
              <TableCell align="left">BVN</TableCell>
              <TableCell align="left">Merchant Id</TableCell>
              <TableCell align="left">Status</TableCell>
              <TableCell width={"20px"}></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {merchant
              .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
              .map((merchant, index) => (
                <TableRow key={index}>
                  <TableCell align="left">{merchant.id}</TableCell>
                  <TableCell align="left">{merchant.fullname}</TableCell>
                  <TableCell align="left">{merchant.email}</TableCell>
                  <TableCell align="left">{merchant.businessName}</TableCell>
                  <TableCell align="left">{merchant.nin}</TableCell>
                  <TableCell align="left">{merchant.bvn}</TableCell>
                  <TableCell align="left">{merchant.merchantId}</TableCell>
                  <TableCell align="left">{merchant.status}</TableCell>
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
          count={merchant.length}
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
