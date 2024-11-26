import React from "react";
// import { Stack } from "@mui/material";
import { Box, styled } from "@mui/material";
import { Breadcrumb } from "app/components";
import Form from "./form";

const Container = styled("div")(({ theme }) => ({
  margin: "30px",
  [theme.breakpoints.down("sm")]: { margin: "16px" },
  "& .breadcrumb": {
    marginBottom: "30px",
    [theme.breakpoints.down("sm")]: { marginBottom: "16px" },
  },
}));

const ChangePassword = () => {
  return (
    <Container>
      <Box className="breadcrumb">
        <Breadcrumb
          routeSegments={[{ name: "Management" }, { name: "Change Password" }]}
        />
      </Box>

      <Form />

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

export default ChangePassword;
