
import React from "react";
// import { Stack } from "@mui/material";
import { Box } from "@mui/material";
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
    </Container>
  );
};

export default Logo;
