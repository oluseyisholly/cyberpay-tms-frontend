import React from "react";
// import { Stack } from "@mui/material";
import { Box, styled } from "@mui/material";
import { Breadcrumb } from "app/components";
import { Container } from "app/views/styles";
import AuditTrailsTable from "./table";

// const Container = styled("div")(({ theme }) => ({
//   margin: "30px",
//   [theme.breakpoints.down("sm")]: { margin: "16px" },
//   "& .breadcrumb": {
//     marginBottom: "30px",
//     [theme.breakpoints.down("sm")]: { marginBottom: "16px" },
//   },
// }));

const AuditTrails = () => {
  return (
    <Container>
      <Box className="breadcrumb">
        <Breadcrumb routeSegments={[{ name: "SetUp" }, { name: "Audit Trails" }]} />
      </Box>

      <AuditTrailsTable/>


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

export default AuditTrails;
