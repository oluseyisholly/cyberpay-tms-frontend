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
  CircularProgress
} from "@mui/material";
import DateRangeFilter from "app/components/DateRangeFilter";
import CustomSearchInput from "app/components/SearchInput";
import CustomButton from "app/components/Button";
import { StyledTable, StyledTableSection1 } from "app/views/styles";
import CustomModal from "app/components/CustomModal";
import AddHostKeys from "./addHostKeys";
import { GETKEYS } from "app/auth/Constants";
import { showToastError } from "app/components/Toast/ToastNotification";
import apiCall2 from "app/utils/apiCall2";



export default function HostKeysTable() {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [openAddHostKeys, setOpenAddHostKeys] = useState(false);
  const [openEditHostKeys, setOpenEditHostKeys] = useState(false);
  const [hostKey, setHostKey] = useState([])
  const [loading, setLoading] = useState(false);
  const handleChangePage = (_, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(+event.target.value);
    setPage(0);
  };
  const getHosts = async () => {
    setLoading(true); // Start loading
    const instance = apiCall2({ useFormData: false });
    try {
      const response = await instance.get(GETKEYS);
      setHostKey(response.data.data);
    } catch (e) {
      const errorMessage = e?.response?.data?.message || "Failed to get all banks";
      showToastError(errorMessage);
    } finally {
      setLoading(false); // End loading
    }
  };
  useEffect(() => {
    getHosts();
  }, []);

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
          text={"ADD HOST KEYS"}
          onClick={() => setOpenAddHostKeys(true)}
        />
      </StyledTableSection1>
      <Box overflow="auto">
        <StyledTable>
          <TableHead>
            <TableRow>
              <TableCell align="left">Id</TableCell>
              <TableCell align="left">Name</TableCell>
              <TableCell align="left">key</TableCell>
              <TableCell width={"20px"}></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
          {loading ? (
              <TableRow>
                <TableCell colSpan={4} align="center">
                  <CircularProgress />
                </TableCell>
              </TableRow>
            ) : (
            hostKey
              .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
              .map((hostKey, index) => (
                <TableRow key={index}>
                  <TableCell align="left">{hostKey.id}</TableCell>
                  <TableCell align="left">{hostKey.name}</TableCell>
                  <TableCell align="left">{hostKey.key}</TableCell>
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
                    <IconButton  onClick={() => setOpenEditHostKeys(true)}>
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
             ))
            ) 
            }
          </TableBody>
        </StyledTable>

        <TablePagination
          sx={{ px: 2 }}
          page={page}
          component="div"
          rowsPerPage={rowsPerPage}
          count={hostKey.length}
          onPageChange={handleChangePage}
          rowsPerPageOptions={[5, 10, 25]}
          onRowsPerPageChange={handleChangeRowsPerPage}
          nextIconButtonProps={{ "aria-label": "Next Page" }}
          backIconButtonProps={{ "aria-label": "Previous Page" }}
        />
      </Box>
      <CustomModal
        isModalOpen={openAddHostKeys}
        onCancel={() => setOpenAddHostKeys(false)}
        children={
          <>
            <AddHostKeys />
          </>
        }
      />

      <CustomModal
        isModalOpen={openEditHostKeys}
        onCancel={() => setOpenEditHostKeys(false)}
        children={
          <>
            <AddHostKeys editable={true} />
          </>
        }
      />
    </>
  );
}