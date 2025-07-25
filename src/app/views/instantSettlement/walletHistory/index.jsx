import React from "react";
// import { Stack } from "@mui/material";
import { Box } from "@mui/material";
import { Breadcrumb } from "app/components";
import { Container } from "app/views/styles";
import WalletHistoryTable from "./table";
import { useParams } from "react-router-dom";
import useAuth from "app/hooks/useAuth";

const Terminal = () => {
  const { id } = useParams();

  return (
    <Container>
      <Box className="breadcrumb">
        <Breadcrumb
          routeSegments={[
            { name: "Instant Settlement" },
            { name: "Wallet History" },
          ]}
        />
      </Box>

      <WalletHistoryTable walletId={id || ""} />
    </Container>
  );
};

export default Terminal;
