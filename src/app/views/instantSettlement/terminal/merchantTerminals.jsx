import React from "react";
// import { Stack } from "@mui/material";
import { Box } from "@mui/material";
import { Breadcrumb } from "app/components";
import { Container } from "app/views/styles";
import TerminalTable from "./table";
import { useParams } from "react-router-dom";

const MerchantTerminal = () => {
  const { id } = useParams();

  return (
    <Container>
      <Box className="breadcrumb">
        <Breadcrumb
          routeSegments={[
            { name: "Instant Settlement" },
            { name: "Merchant" },
            { name: "Terminals" },
          ]}
        />
      </Box>
      <TerminalTable merchantId={id} />
    </Container>
  );
};

export default MerchantTerminal;
