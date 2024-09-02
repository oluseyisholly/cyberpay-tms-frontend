import { useTheme } from "@mui/material/styles";
import ReactEcharts from "echarts-for-react";
import { useState, useEffect } from "react";
import apiCall2 from "app/utils/apiCall2";
import { showToastError } from "app/components/Toast/ToastNotification";
import dayjs from "dayjs";
import { GETCARDTYPE } from "app/auth/Constants";
import DateRangeFilter from "app/components/DateRangeFilter";
import { Box } from "@mui/material";
import { Small } from "app/components/Typography";
import { MatxProgressBar, SimpleCard } from "app/components";


export default function DoughnutChart({ height,  }) {
  const theme = useTheme();
  const [chartData, setChartData] = useState([]);
  const [loading, setLoading] = useState(true);  // Loading state to handle API call
  const [dateRange, setDateRange] = useState([null, null]);
  const processData = (data) => {
    if (!data || !data.length) return [];

    return data.map(item => ({
     name: item.cardtype || '',
      value: Number(item.transactioncount) || 0,
      successfultransactioncount: Number(item.successfultransactioncount) || 0,
      failedtransactioncount: Number(item.failedtransactioncount) || 0,
      
    }));
  };
  const getCardType = async (dateRange) => {
    const instance = apiCall2({ useFormData: false });
    const startDate = dateRange[0] ? dayjs(dateRange[0]).format("YYYY-MM-DD") : null;
      const endDate = dateRange[1] ? dayjs(dateRange[1]).format("YYYY-MM-DD") : null;
      setLoading(true)
      try {
      const response = await instance.get(GETCARDTYPE, {
        params: {
          startDate,
          endDate,
        },
      });
      const responseData = response.data.data; // Adjust based on actual response structure
      setLoading(false)
      setChartData(()=>processData(responseData) ); 
      // Ensure stats is set correctly
    } catch (e) {
      const errorMessage = e?.response?.data?.message || "Failed to get card types";
      showToastError(errorMessage);
      setLoading(false)
    }
  };

  useEffect(() => {
    
      getCardType(dateRange);
    
  }, [dateRange]);

  const handleDateRangeFilter = (range) => {
    setDateRange(range);
    getCardType(range);
  };
  const COLORS = ["#223388", "#223388cc", "#0542bd", "#6d778c"];
  
  // Chart configuration with data from the API
  const option = {
    legend: {
      show: true,
      itemGap: 20,
      icon: "circle",
      bottom: 0,
      textStyle: { color: theme.palette.text.secondary, fontSize: 13, fontFamily: "roboto" }
    },
    tooltip: { show: true, trigger: "item", formatter: "{a} <br/>{b}: {c} ({d}%)" },
    xAxis: [{ axisLine: { show: false }, splitLine: { show: false } }],
    yAxis: [{ axisLine: { show: false }, splitLine: { show: false } }],
    series: [
      {
        name: "Acquire Performance",
        type: "pie",
        radius: ["45%", "72.55%"],
        center: ["50%", "50%"],
        avoidLabelOverlap: false,
        hoverOffset: 5,
        stillShowZeroSum: false,
        label: {
          normal: {
            show: false,
            position: "center",
            textStyle: { color: theme.palette.text.secondary, fontSize: 13, fontFamily: "roboto" },
            formatter: "{a}"
          },
          emphasis: {
            show: true,
            textStyle: { fontSize: "14", fontWeight: "normal" },
            formatter: "{b} \n{c} ({d}%)"
          }
        },
        labelLine: { normal: { show: false } },
        // Use fetched chart data here
        data: chartData,
        itemStyle: {
          emphasis: { shadowBlur: 10, shadowOffsetX: 0, shadowColor: "rgba(0, 0, 0, 0.5)" }
        }
      }
    ]
  };

  return (
    <>
    <DateRangeFilter
        maxWidth={"250px"}
        value={dateRange}
        handleChange={handleDateRangeFilter}
      />
      {loading ? (
        <div>No data</div> // Display loading state
      ) : ( <div>
        <ReactEcharts style={{ height: height }} option={{ ...option, color: COLORS}} />
        <Box>
      {chartData.map((item, index)=>(
        <SimpleCard title="" key={index}>
        <Small color="text.secondary">{item.cardtype}</Small>
        <MatxProgressBar value={item.successfultransactioncount} color="primary" text={`Sucessful ${item.successfultransactioncount}`} />
        <MatxProgressBar value={item.failedtransactioncount} color="secondary" text={`Failed ${item.failedtransactioncount}`} />
      </SimpleCard>
      ))}
    </Box>
      </div>
        
        
      )}
    </>
  );
}
