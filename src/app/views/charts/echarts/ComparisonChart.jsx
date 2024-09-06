import { useTheme } from "@mui/material/styles";
import { useState, useEffect } from "react";
import apiCall2 from "app/utils/apiCall2";
import { showToastError } from "app/components/Toast/ToastNotification";
import { GETGRAPH, GETMERCHANTGRAPH } from "app/auth/Constants";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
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

  return (
    <BarChart
      width={600} // Or make it responsive if needed
      height={300}
      data={chartData} // Data dynamically processed from API
      margin={{
        top: 5,
        right: 30,
        left: 20,
        bottom: 5,
      }}
    >
      <CartesianGrid strokeDasharray="3 3" />
      <XAxis dataKey="name" />
      <YAxis />
      <Tooltip />
      <Legend />
      <Bar dataKey="transactionCount" fill="#223388" />
      <Bar dataKey="successfulTransactions" fill="#223388cc" />
    </BarChart>
  );
}
