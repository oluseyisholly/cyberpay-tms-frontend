import React from "react";
import { Box, styled } from "@mui/material";
import { Breadcrumb } from "app/components";
import TransportTransactionsTable from "./table";

const Container = styled("div")(({ theme }) => ({
  margin: "30px",
  [theme.breakpoints.down("sm")]: { margin: "16px" },
  "& .breadcrumb": {
    marginBottom: "30px",
    [theme.breakpoints.down("sm")]: { marginBottom: "16px" },
  },
}));

const TransportTransactions = () => {
  return (
    <Container>
      <Box className="breadcrumb">
        <Breadcrumb
          routeSegments={[
            { name: "Processing" },
            { name: "Transport Transactions" },
          ]}
        />
      </Box>

      <TransportTransactionsTable />
    </Container>
  );
};

export default TransportTransactions;
