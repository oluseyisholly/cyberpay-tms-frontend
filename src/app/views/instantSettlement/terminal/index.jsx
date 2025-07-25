import React from "react";
// import { Stack } from "@mui/material";
import { Box } from "@mui/material";
import { Breadcrumb } from "app/components";
import { Container } from "app/views/styles";
import TerminalTable from "./table";

const Terminal = () => {
  return (
    <Container>
      <Box className="breadcrumb">
        <Breadcrumb
          routeSegments={[
            { name: "Instant Settlement" },
            { name: "Terminals" },
          ]}
        />
      </Box>

      <TerminalTable />
    </Container>
  );
};

export default Terminal;
