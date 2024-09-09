import React from "react";
import { Box, styled } from "@mui/material";
import { Breadcrumb } from "app/components";
import TransactionTable from "./table";

const Container = styled("div")(({ theme }) => ({
  margin: "30px",
  [theme.breakpoints.down("sm")]: { margin: "16px" },
  "& .breadcrumb": {
    marginBottom: "30px",
    [theme.breakpoints.down("sm")]: { marginBottom: "16px" },
  },
}));

const CallHome = () => {
  // Determine if the user is a merchant from localStorage

  return (
    <Container>
      <Box className="breadcrumb">
        <Breadcrumb
          routeSegments={[{ name: "Processing" }, { name: "Transactions" }]}
        />
      </Box>

      {/* Pass isMerchant prop to TransactionTable */}
      <TransactionTable />

    </Container>
  );
};

export default CallHome;
