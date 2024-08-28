import { useTheme } from "@mui/material/styles";
import { useState, useEffect, useCallback } from "react";
import apiCall2 from "app/utils/apiCall2";
import { showToastError } from "app/components/Toast/ToastNotification";
import { GETCARDTYPE } from "app/auth/Constants";
import { PieChart, Pie, Cell } from 'recharts';
import DateRangeFilter from "app/components/DateRangeFilter";

export default function DoughnutChart({ height, color = [] }) {
  const theme = useTheme();
  const [stats, setStats] = useState([]);
  const [dateRange, setDateRange] = useState([null, null]);

  // Fetch data from API
  const getTerminalSummary = useCallback(async (dateRange) => {
    const instance = apiCall2({ useFormData: false });
    try {
      const response = await instance.get(GETCARDTYPE, {
        params: {
          startDate: dateRange[0]?.format("YYYY-MM-DD"),
          endDate: dateRange[1]?.format("YYYY-MM-DD"),
        },
      });
      const responseData = response.data.data; // Adjust if your response is different
      console.log(responseData);
      setStats(processChartData(responseData)); // Process the API data
    } catch (e) {
      const errorMessage = e?.response?.data?.message || "Failed to get card types";
      showToastError(errorMessage);
    }
  }, []);

  useEffect(() => {
    if (dateRange[0] && dateRange[1]) {
      getTerminalSummary(dateRange);
    }
  }, [dateRange]);

  const handleDateRangeFilter = (range) => {
    setDateRange(range);
  };

  // Process API data into a format suitable for recharts
  const processChartData = (data) => {
    if (!data || !data.length) return [];
    
    // Assuming each item has `cardTypeName` and `transactionCount`
    return data.map(item => ({
      value: item.transactionCount || 0, // Replace with correct value field
      name: item.cardTypeName || "Unknown"  // Replace with correct name field
    }));
  };

  const COLORS = ["#223388cc", "#00C49F", "#FFBB28", "#FF8042"];

  const RADIAN = Math.PI / 180;
  const renderCustomizedLabel = ({
    cx,
    cy,
    midAngle,
    innerRadius,
    outerRadius,
    percent,
    index
  }) => {
    const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
    const x = cx + radius * Math.cos(-midAngle * RADIAN);
    const y = cy + radius * Math.sin(-midAngle * RADIAN);

    return (
      <text
        x={x}
        y={y}
        fill="white"
        textAnchor={x > cx ? "start" : "end"}
        dominantBaseline="central"
      >
        {`${(percent * 100).toFixed(0)}%`}
      </text>
    );
  };

  return (
    <div>
      <DateRangeFilter
        maxWidth={"250px"}
        value={dateRange}
        onChange={handleDateRangeFilter}
      />
      {stats.length > 0 ? (  // Ensure stats is populated
        <PieChart width={400} height={400}>
          <Pie
            data={stats}
            cx={200}
            cy={200}
            labelLine={false}
            label={renderCustomizedLabel}
            outerRadius={80}
            fill="#8884d8"
            dataKey="value"
          >
            {stats.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
        </PieChart>
      ) : (
        <p>No data available</p>
      )}
    </div>
  );
}
