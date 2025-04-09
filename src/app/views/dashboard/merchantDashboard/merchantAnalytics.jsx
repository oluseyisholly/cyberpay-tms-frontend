import { Fragment } from "react";
import { Card, Grid, styled, useTheme } from "@mui/material";
// import RowCards from "./shared/RowCards";
import StatCards from "./shared/MerchantStatCards";
import Campaigns from "./shared/MerchantCampaigns";
import StatCards2 from "./shared/MerchantStatCards2";
import DoughnutChart from "./shared/MerchantDoughnut";
// import UpgradeCard from "./shared/UpgradeCard";
import TopSellingTable from "./shared/MerchantTopSellingTable";
import ComparisonChart from "app/views/charts/echarts/ComparisonChart";
import { useState } from "react";
import dayjs from "dayjs";


// STYLED COMPONENTS
const ContentBox = styled("div")(({ theme }) => ({
  margin: "30px",
  [theme.breakpoints.down("sm")]: { margin: "16px" },
}));

const Title = styled("span")(() => ({
  fontSize: "1rem",
  fontWeight: "500",
  marginRight: ".5rem",
  textTransform: "capitalize",
}));

const SubTitle = styled("span")(({ theme }) => ({
  fontSize: "0.875rem",
  color: theme.palette.text.secondary,
}));

// const H4 = styled("h4")(({ theme }) => ({
//   fontSize: "1rem",
//   fontWeight: "500",
//   marginBottom: "16px",
//   textTransform: "capitalize",
//   color: theme.palette.text.secondary,
// }));

export default function MerchantAnalytics() {
  const theme = useTheme();

  const [dateRange, setDateRange] = useState([dayjs(), dayjs()]);

  const handleDateRangeFilter = (range) => {
    setDateRange(range);
  };
  return (
    <Fragment>
      <ContentBox className="analytics">
        <Grid container spacing={3}>
          <Grid item lg={8} md={8} sm={12} xs={12}>
            <StatCards2 />
            <StatCards />
            {/* <TopSellingTable /> */}

            {/* <H4>Ongoing Projects</H4>
            <RowCards /> */}

            <ComparisonChart
              height="350px"
              color={[theme.palette.primary.dark, theme.palette.primary.light]}
              isMerchant={true}
            />
          </Grid>

          <Grid item lg={4} md={4} sm={12} xs={12}>
            <Card sx={{ px: 3, py: 2, mb: 3 }}>
              <Title>Acquire Performance By Card</Title>
              <SubTitle>Today</SubTitle>

              <DoughnutChart height="300px" />

              <Campaigns />
            </Card>

            {/* <UpgradeCard /> */}

            <TopSellingTable />
          </Grid>
        </Grid>
        {/* <Grid container spacing={3}>
          <Grid item lg={12} md={12} sm={12} xs={12}>
            <ComparisonChart
              height="350px"
              color={[theme.palette.primary.dark, theme.palette.primary.light]}
            />
          </Grid>
        </Grid> */}
      </ContentBox>
    </Fragment>
  );
}
