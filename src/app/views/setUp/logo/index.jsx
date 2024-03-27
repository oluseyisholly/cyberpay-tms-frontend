
import React from "react";
// import { Stack } from "@mui/material";
import { Box, styled } from "@mui/material";
import { Breadcrumb } from "app/components";
import LogoTable from "./table";
import { Container } from "app/views/styles";



const Logo = () => {
  return (
    <Container>
      <Box className="breadcrumb">
        <Breadcrumb
          routeSegments={[{ name: "SetUp" }, { name: "Logo" }]}
        />
      </Box>

      <LogoTable />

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

export default Logo;
