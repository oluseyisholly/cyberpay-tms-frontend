
import React from "react";
// import { Stack } from "@mui/material";
import { Box } from "@mui/material";
import { Breadcrumb } from "app/components";
import BankTable from "./table";
import { Container } from "app/views/styles";
import apiCall from "app/utils/apiCall";
import { useQuery } from "@tanstack/react-query";

// const Container = styled("div")(({ theme }) => ({
//   margin: "30px",
//   [theme.breakpoints.down("sm")]: { margin: "16px" },
//   "& .breadcrumb": {
//     marginBottom: "30px",
//     [theme.breakpoints.down("sm")]: { marginBottom: "16px" },
//   },
// }));

const Bank = () => {


  // const getStuffs = async () => {
  //   const result = await apiCall({useFormData: false}).get("/faculties");
  //   return result
  // };

  // const {
  //   data: _faculties,

  //   status,
  // } = useQuery({
  //   queryKey: ["get-faculties"],
  //   queryFn: () => getStuffs(),
  // });

  return (
    <Container>
      <Box className="breadcrumb">
        <Breadcrumb
          routeSegments={[{ name: "SetUp" }, { name: "Bank" }]}
        />
      </Box>


      <BankTable />

      {/* <Stack spacing={3}>
      <SimpleCard title="Simple Form">
        <SimpleForm />
      </SimpleCard>

      <SimpleCard title="stepper form">
        <StepperForm />
      </SimpleCard>
    </Stack> */}
    </Container>
  );
};

export default Bank;
