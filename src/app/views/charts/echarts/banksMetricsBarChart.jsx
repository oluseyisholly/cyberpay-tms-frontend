import { useTheme } from "@mui/material/styles";
import { useState, useEffect } from "react";
import apiCall2 from "app/utils/apiCall2";
import { showToastError } from "app/components/Toast/ToastNotification";
import ReactEcharts from "echarts-for-react";

import {
  GETBANKSMETRICS,
  GETGRAPH,
  GETMERCHANTBANKSMETRICS,
  GETMERCHANTGRAPH,
} from "app/auth/Constants";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import apiCallForMerchant2 from "app/utils/merchantapicall2";
import dayjs from "dayjs";
import useAuth from "app/hooks/useAuth";
import { authRoles } from "app/auth/authRoles";

export default function BankMetricsBarChart({
  height,
  color = [],
  isMerchant = false,
  dateRange,
}) {
  const theme = useTheme();
  const [stats, setStats] = useState([]);
  const [rich, setRich] = useState({});
  const { role } = useAuth();



  // Fetch data from API
  const getBanksTerminalMetrics = async () => {
    const apiInstance = isMerchant
      ? apiCallForMerchant2({ useFormData: false })
      : apiCall2({ useFormData: false });

    // const endpoint = isMerchant ? GETMERCHANTBANKSMETRICS : GETBANKSMETRICS;

    const endpoint = authRoles.merchantRole === role
              ? GETMERCHANTBANKSMETRICS
              : GETBANKSMETRICS


    try {
      const response = await apiInstance.get(endpoint, {
        params: dateRange
          ? {
              startDate: dayjs(dateRange[0]).format("YYYY-MM-DD"),
              endDate: dayjs(dateRange[1]).format("YYYY-MM-DD"),
            }
          : {},
      });
      const responseData = response.data.data;
      const transformedBankData = transformData(responseData);

      setStats(responseData);
      setRich(transformedBankData);

    } catch (e) {
      // const errorMessage = e?.response?.data?.message || "Failed to get data";
      // showToastError(errorMessage);
    }
  };

  

  useEffect(() => {
    getBanksTerminalMetrics();
  }, [isMerchant, dateRange]);

  // Process API data for recharts
  const processData = (data) => {
    if (!data || !data.length) return [];


    return data.map((item) => ({
      name: item?.name.split(" ")[0],
      transactionCount: item?.count || 0,
      successfulTransactions: item?.performance || 0,
    }));
  };


  const chartData = processData(stats);
  const option = {
    title: {
      text: `Bank Metrics `, // Main title
      left: "center",
      textStyle: {
        fontSize: 18,
        fontWeight: "bold",
      },
    },
    legend: {
      bottom: -5, // Moves legend to the bottom
      orient: "horizontal", // Arranges legend items in a row
      textStyle: { fontSize: 12 },
      formatter: (name) => {
        // Customize the legend text
        const customNames = {
          transactionCount: "Transaction Volume",
          successfulTransactions: "Successful Volume",
        };
        return customNames[name] || name; // Return custom name if available
      },
    },
    tooltip: {
      trigger: "axis",
      axisPointer: {
        type: "shadow", // Highlights the whole bar
      },
      formatter: (params) => {
        const data = params[0];
        return `<strong>${data?.name}</strong> <br/> Total: ${data?.data?.transactionCount}<br/> Successful ${data?.data?.successfulTransactions}  `;
      },
    },
    grid: { top: "10%", bottom: "20%", left: "5%", right: "0%" },
    color: ["#D3D3D3", "#650418"],
    barGap: 0.2,
    barMaxWidth: "64px",
    dataset: {
      source: chartData, // Dynamically populated data
    },
    xAxis: {
      type: "category",
      axisLine: { show: false },
      splitLine: { show: false },
      axisTick: { show: false },
      axisLabel: {
        formatter: (value) => {

          // const images = {
          //   "Sterling Bank": "{sterling|}",
          //   Banana: "{banana|}",
          //   Cherry: "{cherry|}",
          //   Date: "{date|}",
          // };
          // return  images[value] || value;


          return `{${value}|}`;
        },
        rich,
      },
    },
    yAxis: {
      axisLine: { show: false },
      axisTick: { show: false },
      splitLine: {
        lineStyle: { color: theme.palette.text.secondary, opacity: 0.15 },
      },
      axisLabel: {
        fontSize: 13,
        fontFamily: "roboto",
        color: theme.palette.text.secondary,
      },
    },
    series: [
      {
        type: "bar",
        itemStyle: {
          borderRadius: [2, 2, 0, 0], // Top-left, top-right, bottom-right, bottom-left
        },
      },
      {
        type: "bar",
        itemStyle: {
          borderRadius: [2, 2, 0, 0], // Top-left, top-right, bottom-right, bottom-left
        },
      },
    ],
  };

  return <ReactEcharts style={{ height: height }} option={option} />;
}

const transformData = (data) => {
  return data.reduce((acc, bank) => {
    acc[bank.name.split(" ")[0]] = {
      height: 35,
      width: 40,
      backgroundColor: {
        image: bank.logo
          ? `${process.env.REACT_APP_BASE_URL}/${bank.logo.download}`
          : "",
      },
    };
    return acc;
  }, {});
};
