import React from "react";
// import { Stack } from "@mui/material";
import { Box } from "@mui/material";
import { Breadcrumb } from "app/components";
import { Container } from "app/views/styles";
import WalletHistoryTable from "./table";
import { useParams } from "react-router-dom";
import useAuth from "app/hooks/useAuth";
import { authRoles } from "app/auth/authRoles";

const Terminal = () => {
  const { id } = useParams();
  const { role } = useAuth();

  const isMerchantRole = authRoles.merchantRole === role;
  const navigationTag = isMerchantRole
    ? [{ name: "Instant Settlement" }, { name: "Wallet" }]
    : [
        { name: "Instant Settlement" },
        { name: "Merchant" },
        { name: "Wallet History" },
      ];
      

  return (
    <Container>
      <Box className="breadcrumb">
        <Breadcrumb routeSegments={navigationTag} />
      </Box>

      <WalletHistoryTable walletId={id || ""} />
    </Container>
  );
};

export default Terminal;
