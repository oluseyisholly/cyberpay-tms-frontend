import React, { useState, useCallback } from "react";
import { Card, Grid, styled, useTheme } from "@mui/material";
import StatCards from "./shared/StatCards";
import Campaigns from "./shared/Campaigns";
import StatCards2 from "./shared/StatCards2";
import DoughnutChart from "./shared/Doughnut";
import TopSellingTable from "./shared/TopSellingTable";
import ComparisonChart from "../charts/echarts/ComparisonChart";
import DateRangeFilter from "app/components/DateRangeFilter";
import { Fragment } from "react";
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

export default function Analytics() {
  const theme = useTheme();

  // State for the selected date range
  const [dateRange, setDateRange] = useState([]);

  // Handle date range change
  const handleDateRangeChange = useCallback((dates) => {
    setDateRange(dates);
  }, []);

  return (
    <Fragment>
      <ContentBox className="analytics">
        <DateRangeFilter
          placeholder={["Start Date", "End Date"]}
          handleChange={handleDateRangeChange}
          value={dateRange}
          maxWidth="400px"
          label="Filter by Date Range"
        />

        <Grid container spacing={3}>
          <Grid item lg={8} md={8} sm={12} xs={12}>
            <StatCards2 />
            <StatCards />

            <ComparisonChart
              height="350px"
              color={[theme.palette.primary.dark, theme.palette.primary.light]}
              dateRange={dateRange} // Pass dateRange to ComparisonChart if needed
            />
          </Grid>

          <Grid item lg={4} md={4} sm={12} xs={12}>
            <Card sx={{ px: 3, py: 2, mb: 3 }}>
              <Title>Acquire Performance By Card</Title>
              <SubTitle>Today</SubTitle>

              <DoughnutChart
                height="300px"
                color={[
                  theme.palette.primary.dark,
                  theme.palette.primary.main,
                  theme.palette.primary.light,
                ]}
                dateRange={dateRange} // Pass dateRange to DoughnutChart
              />

              <Campaigns />
            </Card>

            <TopSellingTable dateRange={dateRange} /> {/* Pass dateRange to TopSellingTable */}
          </Grid>
        </Grid>
      </ContentBox>
    </Fragment>
  );
}
