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
  ResponsiveContainer
} from "recharts";
import apiCallForMerchant2 from "app/utils/merchantapicall2";

export default function ComparisonChart({ height, color = [], isMerchant = false }) {
  const theme = useTheme();
  const [stats, setStats] = useState([]);

  // Fetch data from API
  const getTerminalSummary = async () => {
    const apiInstance = isMerchant ? apiCallForMerchant2({ useFormData: false }) : apiCall2({ useFormData: false });
    const endpoint = isMerchant ? GETMERCHANTGRAPH : GETGRAPH;
    
    try {
      const response = await apiInstance.get(endpoint);
      const responseData = response.data.data;
      setStats(responseData);
    } catch (e) {
      const errorMessage = e?.response?.data?.message || "Failed to get data";
      showToastError(errorMessage);
    }
  };

  useEffect(() => {
    getTerminalSummary();
  }, [isMerchant]);

  // Process API data for recharts
  const processData = (data) => {
    if (!data || !data.length) return [];

    return data.map(item => ({
      name: item.monthName.slice(0,3),
      transactionCount: item.transactioncount || 0,
      successfulTransactions: item.successfulTransactionCount || 0,
      amount: item.transactioncount
    }));
  };

  const chartData = processData(stats);
  const option = {
    grid: { top: "20%", bottom: "10%", right: "5%" },
    legend: { show: false },
    color: ["#223388", "rgba(34, 51, 136, 0.8)"],
    barGap: 0,
    barMaxWidth: "64px",
    dataset: {
      source: chartData // Dynamically populated data
    },
    xAxis: {
      type: "category",
      axisLine: { show: false },
      splitLine: { show: false },
      axisTick: { show: false },
      axisLabel: {
        fontSize: 13,
        fontFamily: "roboto",
        color: theme.palette.text.secondary
      }
    },
    yAxis: {
      axisLine: { show: false },
      axisTick: { show: false },
      splitLine: { lineStyle: { color: theme.palette.text.secondary, opacity: 0.15 } },
      axisLabel: {
        fontSize: 13,
        fontFamily: "roboto",
        color: theme.palette.text.secondary
      }
    },
    series: [{ type: "bar" }, { type: "bar" }]
  };

  return <ReactEcharts style={{ height: height }} option={option} />;
}