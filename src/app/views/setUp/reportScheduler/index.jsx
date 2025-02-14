
import React from "react";
// import { Stack } from "@mui/material";
import { Box } from "@mui/material";
import { Breadcrumb } from "app/components";
import ReportSchedulerTable from "./table";
import { Container } from "app/views/styles";

// const Container = styled("div")(({ theme }) => ({
//   margin: "30px",
//   [theme.breakpoints.down("sm")]: { margin: "16px" },
//   "& .breadcrumb": {
//     marginBottom: "30px",
//     [theme.breakpoints.down("sm")]: { marginBottom: "16px" },
//   },
// }));

const ReportScheduler = () => {

  return (
    <Container>
      <Box className="breadcrumb">
        <Breadcrumb
          routeSegments={[{ name: "SetUp" }, { name: "Report Scheduler" }]}
        />
      </Box>


      <ReportSchedulerTable />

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

export default ReportScheduler;
