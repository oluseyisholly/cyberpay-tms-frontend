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

export default function BankMetricsBarChart({
  height,
  color = [],
  isMerchant = false,
  dateRange,
}) {
  const theme = useTheme();
  const [stats, setStats] = useState([]);
  const year = new Date().getFullYear();

  // Fetch data from API
  const getBanksTerminalMetrics = async () => {
    const apiInstance = isMerchant
      ? apiCallForMerchant2({ useFormData: false })
      : apiCall2({ useFormData: false });

    const endpoint = isMerchant ? GETMERCHANTBANKSMETRICS : GETBANKSMETRICS;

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
      setStats(responseData);
    } catch (e) {
      const errorMessage = e?.response?.data?.message || "Failed to get data";
      showToastError(errorMessage);
    }
  };

  useEffect(() => {
    getBanksTerminalMetrics();
  }, [isMerchant, dateRange]);

  // Process API data for recharts
  const processData = (data) => {
    if (!data || !data.length) return [];

    console.log(data);

    return data.map((item) => ({
      name: item?.name,
      transactionCount: item?.count || 0,
      successfulTransactions: item?.performance || 0,
    }));
  };

  console.log(processData(stats));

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
      bottom: -0, // Moves legend to the bottom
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
    grid: { top: "20%", bottom: "15%", left: "5%", right: "0%" },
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
            const images = {
              Apple: "{apple|}",
              Banana: "{banana|}",
              Cherry: "{cherry|}",
              Date: "{date|}",
            };
            return images['apple'] || value;
          },
          rich: {
            apple: {
              height: 40, // Adjust image size
              width: 40,
              backgroundColor: {
                image: "localhost:3000/logo/access.png",
              },
            },
          },
        fontSize: 13,
        fontFamily: "roboto",
        color: theme.palette.text.secondary,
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
          borderRadius: [2, 2, 0, 0],  // Top-left, top-right, bottom-right, bottom-left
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


const options = {
    title: {
      text: "Sales Data",
      left: "center",
    },
    tooltip: {
      trigger: "axis",
      axisPointer: { type: "shadow" },
    },
    legend: {
      bottom: 0,
      left: "center",
    },
    grid: {
      top: 60,
      left: 30,
      right: 10,
      bottom: 80, // Extra space for images
      containLabel: true,
    },
    xAxis: {
      type: "category",
      data: ["Apple", "Banana", "Cherry", "Date"],
      axisLabel: {
        formatter: (value) => {
          const images = {
            Apple: "{apple|}",
            Banana: "{banana|}",
            Cherry: "{cherry|}",
            Date: "{date|}",
          };
          return images['apple'] || value;
        },
        rich: {
          apple: {
            height: 40, // Adjust image size
            width: 40,
            backgroundColor: {
              image: "localhost:3000/logo/access.png",
            },
          },
          banana: {
            height: 40,
            width: 40,
            backgroundColor: {
              image: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ea/Banana.jpg/200px-Banana.jpg",
            },
          },
          cherry: {
            height: 40,
            width: 40,
            backgroundColor: {
              image: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bb/Cherry_Stella444.jpg/200px-Cherry_Stella444.jpg",
            },
          },
          date: {
            height: 40,
            width: 40,
            backgroundColor: {
              image: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/bf/Phoenix_dactylifera_%28date_fruit%29.jpg/200px-Phoenix_dactylifera_%28date_fruit%29.jpg",
            },
          },
        },
      },
    },
    yAxis: {
      type: "value",
      name: "Units Sold",
    },
    series: [
      {
        name: "Apple Sales",
        type: "bar",
        data: [30, 0, 0, 0],
        itemStyle: { color: "#e74c3c" },
      },
      {
        name: "Banana Sales",
        type: "bar",
        data: [0, 80, 0, 0],
        itemStyle: { color: "#2ecc71" },
      },
      {
        name: "Cherry Sales",
        type: "bar",
        data: [0, 0, 45, 0],
        itemStyle: { color: "#f1c40f" },
      },
      {
        name: "Date Sales",
        type: "bar",
        data: [0, 0, 0, 60],
        itemStyle: { color: "#9b59b6" },
      },
    ],
  };