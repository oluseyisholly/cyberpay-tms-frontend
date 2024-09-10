import React from "react";
// import { Stack } from "@mui/material";
import { Box, styled } from "@mui/material";
import { Breadcrumb } from "app/components";
import BankTransferTable from "./table";

const Container = styled("div")(({ theme }) => ({
  margin: "30px",
  [theme.breakpoints.down("sm")]: { margin: "16px" },
  "& .breadcrumb": {
    marginBottom: "30px",
    [theme.breakpoints.down("sm")]: { marginBottom: "16px" },
  },
}));

const MerchantBankTransfer = () => {
  return (
    <Container>
      <Box className="breadcrumb">
        <Breadcrumb
          routeSegments={[{ name: "Processing" }, { name: " Bank Transfer" }]}
        />
      </Box>

      <BankTransferTable />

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

export default MerchantBankTransfer;
