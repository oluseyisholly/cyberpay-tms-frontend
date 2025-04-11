import { useTheme } from "@mui/material/styles";
import ReactEcharts from "echarts-for-react";
import { useState, useEffect } from "react";
import apiCall2 from "app/utils/apiCall2";
import { showToastError } from "app/components/Toast/ToastNotification";
import dayjs from "dayjs";
import { GETCARDTYPE, GETMERCHANTCARDTYPE } from "app/auth/Constants";
import DateRangeFilter from "app/components/DateRangeFilter";
import { UseDateRange } from "app/contexts/DateRangeContext";
import useAuth from "app/hooks/useAuth";
import { authRoles } from "app/auth/authRoles";

export default function DoughnutChart({ height, dateRange }) {
  const theme = useTheme();
  const [chartData, setChartData] = useState([]);
  const [loading, setLoading] = useState(true); // Loading state to handle API call
  const {role} = useAuth()

  const processData = (data) => {
    if (!data || !data.length) return [];

    return data.map((item) => ({
      name: item.cardtype || "",
      value: Number(item.transactioncount) || 0,
      successfultransactioncount: Number(item.successfultransactioncount) || 0,
      failedtransactioncount: Number(item.failedtransactioncount) || 0,
    }));
  };

  const getCardType = async (dateRange) => {
    const instance = apiCall2({ useFormData: false });

    const endpoint = authRoles.merchantRole === role
                      ? GETMERCHANTCARDTYPE
                      : GETCARDTYPE

    setLoading(true);
    try {
      const response = await instance.get(endpoint, {
        params: dateRange
          ? {
              startDate: dayjs(dateRange[0]).format("YYYY-MM-DD"),
              endDate: dayjs(dateRange[1]).format("YYYY-MM-DD"),
            }
          : {},
      });
      const responseData = response.data.data; // Adjust based on actual response structure
      setLoading(false);
      setChartData(() => processData(responseData));
      // Ensure stats is set correctly
    } catch (e) {
      const errorMessage =
        e?.response?.data?.message || "Failed to get card types";
      showToastError(errorMessage);
      setLoading(false);
    }
  };

  useEffect(() => {
    getCardType(dateRange);
  }, [dateRange]);

  const COLORS = ["#650418", "white", "#1976d2  ", "#D3D3D3"];

  // Chart configuration with data from the API
  const option = {
    backgroundColor: "#f3f3f3",
    legend: {
      show: true,
      itemGap: 20,
      icon: "circle",
      bottom: 0,
      textStyle: {
        color: theme.palette.text.secondary,
        fontSize: 13,
        fontFamily: "roboto",
      },
    },
    tooltip: {
      show: true,
      trigger: "item",
      formatter: "{a} <br/>{b}: {c} ({d}%)",
    },
    xAxis: [{ axisLine: { show: false }, splitLine: { show: false } }],
    yAxis: [{ axisLine: { show: false }, splitLine: { show: false } }],
    series: [
      {
        name: "Acquire Performance",
        type: "pie",
        radius: ["45%", "72.55%"],
        center: ["50%", "40%"],
        avoidLabelOverlap: false,
        hoverOffset: 5,
        stillShowZeroSum: false,
        label: {
          normal: {
            show: false,
            position: "center",
            textStyle: {
              color: theme.palette.text.secondary,
              fontSize: 13,
              fontFamily: "roboto",
            },
            formatter: "{a}",
          },
          emphasis: {
            show: true,
            textStyle: { fontSize: "14", fontWeight: "normal" },
            formatter: "{b} \n{c} ({d}%)",
          },
        },
        labelLine: { normal: { show: false } },
        // Use fetched chart data here
        data: chartData,
        itemStyle: {
          emphasis: {
            shadowBlur: 10,
            shadowOffsetX: 0,
            shadowColor: "rgba(0, 0, 0, 0.5)",
          },
        },
      },
    ],
  };

  return (
    <>
      {loading ? (
        <div>No data</div> // Display loading state
      ) : (
        <div style={{ paddingTop: "10px" }}>
          <ReactEcharts
            style={{ height: height }}
            option={{ ...option, color: COLORS }}
          />
        </div>
      )}
    </>
  );
}
