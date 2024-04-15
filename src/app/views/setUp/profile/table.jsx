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
import AddProfile from "./add";

const profile = [
  {
    id: "1",
    name: "FCMB",
  },
  {
    id: "1",
    name: "FCMB",
  },
  {
    id: "1",
    name: "FCMB",
  },
  {
    id: "1",
    name: "FCMB",
  },
  {
    id: "1",
    name: "FCMB",
  },
];

export default function ProfileTable() {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [openAddProfile, setOpenAddProfile] = useState(false);
  const [openEditProfile, setOpenEditProfile] = useState(false);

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
          text={"Add"}
          onClick={() => setOpenAddProfile(true)}
        />
      </StyledTableSection1>
      <Box overflow="auto">
        <StyledTable>
          <TableHead>
            <TableRow>
              <TableCell align="left">Id</TableCell>
              <TableCell align="left">Name</TableCell>
              <TableCell width={"20px"}></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {profile
              .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
              .map((profile, index) => (
                <TableRow key={index}>
                  <TableCell align="left">{profile.id}</TableCell>
                  <TableCell align="left">{profile.name}</TableCell>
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
          count={profile.length}
          onPageChange={handleChangePage}
          rowsPerPageOptions={[5, 10, 25]}
          onRowsPerPageChange={handleChangeRowsPerPage}
          nextIconButtonProps={{ "aria-label": "Next Page" }}
          backIconButtonProps={{ "aria-label": "Previous Page" }}
        />
      </Box>

      <CustomModal
        isModalOpen={openAddProfile}
        modalWidth={"700px"}
        onCancel={() => setOpenAddProfile(false)}
        children={
          <>
            <AddProfile />
          </>
        }
      />
      <CustomModal
        isModalOpen={openEditProfile}
        modalWidth={"700px"}
        onCancel={() => setOpenEditProfile(false)}
        children={
          <>
            <AddProfile editable={true} />
          </>
        }
      />
    </>
  );
}
