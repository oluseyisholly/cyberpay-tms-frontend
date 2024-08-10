import { useState, useEffect } from "react";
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
import AddMerchant from "./add";
import apiCall from "app/utils/apiCall";
import apiCall2 from "app/utils/apiCall2";
import { GETMERCHANTS } from "app/auth/Constants";
import { showToastError,showToastSuccess } from "app/components/Toast/ToastNotification";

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
  const [openAddMerchant, setOpenAddMerchant] = useState(false);
  const [openEditMerchant, setOpenEditMerchant] = useState(false);
  const [loading, setLoading] = useState(false)
  const [merchants, setMerchants] = useState([])
  const [selectedmerchants, setSelectedMerchants] = useState(null);

  const handleChangePage = (_, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(+event.target.value);
    setPage(0);
  };
  const getMerchants = async () => {
    setLoading(true); // Start loading
    const instance = apiCall2({ useFormData: false });
    try {
      const response = await instance.get(GETMERCHANTS);
      setMerchants(response.data.data);
    } catch (e) {
      const errorMessage = e?.response?.data?.message || "Failed to get all merchants";
      showToastError(errorMessage);
    } finally {
      setLoading(false); // End loading
    }
  };
  useEffect(() => {
    getMerchants();
  }, []);
  const handleCloseModal = () => {
    setOpenAddMerchant(false);
    setOpenEditMerchant(false);
    getMerchants();
  };

  const handleEditMerchants = (key) => {
    setSelectedMerchants(key);
    setOpenEditMerchant(true);
  };

 

  return (
    <>
      <StyledTableSection1>
        <div>
          #<DateRangeFilter maxWidth={"250px"} />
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
          text={"Add "}
          onClick={() => setOpenAddMerchant(true)}
        />
      </StyledTableSection1>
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
            {merchants
              .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
              .map((merchant, index) => (
                <TableRow key={index}>
                  <TableCell align="left">{merchant.id}</TableCell>
                  <TableCell align="left">{merchant.fullname}</TableCell>
                  <TableCell align="left">{merchant.email}</TableCell>
                  <TableCell align="left">{merchant.businessname}</TableCell>
                  <TableCell align="left">{merchant.nin}</TableCell>
                  <TableCell align="left">{merchant.bvn}</TableCell>
                  <TableCell align="left">{merchant.merchantid}</TableCell>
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
                    <IconButton onClick={() => setOpenEditMerchant(true)}>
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

      <CustomModal
        isModalOpen={openAddMerchant}
        modalWidth={"700px"}
        onCancel={() => setOpenAddMerchant(false)}
        children={
          <>
            <AddMerchant />
          </>
        }
      />
      <CustomModal
        isModalOpen={openEditMerchant}
        modalWidth={"700px"}
        onCancel={() => setOpenEditMerchant(false)}
        children={
          <>
            <AddMerchant editable={true} />
          </>
        }
      />
    </>
  );
}
