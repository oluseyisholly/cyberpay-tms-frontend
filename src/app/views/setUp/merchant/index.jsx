import React from "react";
// import { Stack } from "@mui/material";
import { Box, styled } from "@mui/material";
import { Breadcrumb } from "app/components";
import { Container } from "app/views/styles";
import MerchantTable from "./table";



const Merchant = () => {
  return (
    <Container>
      <Box className="breadcrumb">
        <Breadcrumb routeSegments={[{ name: "SetUp" }, { name: "Merchant" }]} />
      </Box>

      <MerchantTable/>
    </Container>
  );
};

export default Merchant;
