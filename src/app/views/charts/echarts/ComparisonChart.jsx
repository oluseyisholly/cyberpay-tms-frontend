import { useTheme } from "@mui/material/styles";
import { useState, useEffect } from "react";
import apiCall2 from "app/utils/apiCall2";
import { showToastError } from "app/components/Toast/ToastNotification";
import ReactEcharts from "echarts-for-react";

import { GETGRAPH, GETMERCHANTGRAPH } from "app/auth/Constants";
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
import { authRoles } from "app/auth/authRoles";
import useAuth from "app/hooks/useAuth";

export default function ComparisonChart({
  height,
  color = [],
  isMerchant = false,
}) {
  const theme = useTheme();
  const [stats, setStats] = useState([]);
  const year = new Date().getFullYear();
  const {role} = useAuth();

  // Fetch data from API
  const getTerminalSummary = async () => {
    const apiInstance = isMerchant
      ? apiCallForMerchant2({ useFormData: false })
      : apiCall2({ useFormData: false });

    const endpoint = authRoles.merchantRole === role
                      ? GETMERCHANTGRAPH
                      : GETGRAPH

    try {
      const response = await apiInstance.get(endpoint);
      const responseData = response.data.data;
      setStats(responseData);
    } catch (e) {
      // const errorMessage = e?.response?.data?.message || "Failed to get data";
      // showToastError(errorMessage);
    }
  };

  useEffect(() => {
    getTerminalSummary();
  }, [isMerchant]);

  // Process API data for recharts
  const processData = (data) => {
    if (!data || !data.length) return [];

    return data.map((item) => ({
      name: item.monthName.slice(0, 3),
      transactionCount: item.transactioncount || 0,
      successfulTransactions: item.successfulTransactionCount || 0,
      amount: item.transactioncount,
    }));
  };

  const chartData = processData(stats);
  const option = {
    title: {
      text: `${year} Transaction Metrics `, // Main title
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
    grid: { top: "20%", bottom: "10%", right: "5%", left: "5%" },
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
