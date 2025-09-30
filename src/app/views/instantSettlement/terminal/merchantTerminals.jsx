import React from "react";
// import { Stack } from "@mui/material";
import { Box } from "@mui/material";
import { Breadcrumb } from "app/components";
import { Container } from "app/views/styles";
import TerminalTable from "./table";

const MerchantTerminal = () => {
  const { id } = useParams();

  return (
    <Container>
      <Box className="breadcrumb">
        <Breadcrumb
          routeSegments={[
            { name: "Instant Settlement" },
            { name: "Terminals" },
            { name: "Merchant" },
          ]}
        />
      </Box>
      <TerminalTable merchantId={id} />
    </Container>
  );
};

export default MerchantTerminal;
