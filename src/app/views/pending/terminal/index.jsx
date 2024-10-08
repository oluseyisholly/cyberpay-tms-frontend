
import React from "react";
// import { Stack } from "@mui/material";
import { Box } from "@mui/material";
import { Breadcrumb } from "app/components";
import { Container } from "app/views/styles";
import PendingTerminalTable from "./table";
import EditRequest from "./EditRequest";
import BlockRequest from "./BlockRequest";
import DeleteRequest from "./DeleteRequest";
// const Container = styled("div")(({ theme }) => ({
//   margin: "30px",
//   [theme.breakpoints.down("sm")]: { margin: "16px" },
//   "& .breadcrumb": {
//     marginBottom: "30px",
//     [theme.breakpoints.down("sm")]: { marginBottom: "16px" },
//   },
// }));

const PendingTerminal = () => {
  return (
    <Container>
      <Box className="breadcrumb">
        <Breadcrumb
          routeSegments={[{ name: "Pending" }, { name: "Terminal" }]}
        />
      </Box>

      <PendingTerminalTable />
      <EditRequest />
      <BlockRequest />
      <DeleteRequest />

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

export default PendingTerminal;
