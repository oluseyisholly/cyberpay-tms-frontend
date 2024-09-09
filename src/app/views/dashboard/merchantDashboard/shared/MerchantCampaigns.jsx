import { useState, useEffect } from "react";
import { showToastError } from "app/components/Toast/ToastNotification";
import dayjs from "dayjs";
import { GETMERCHANTCARDTYPE } from "app/auth/Constants";
import { Box } from "@mui/material";
import { Small } from "app/components/Typography";
import { MatxProgressBar, SimpleCard } from "app/components";
import { UseDateRange } from "app/contexts/DateRangeContext";
import apiCallForMerchant2 from "app/utils/merchantapicall2";



export default function Campaigns() {
  const [chartData, setChartData] = useState([]);
  const {dateRange} = UseDateRange()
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
    const instance = apiCallForMerchant2({ useFormData: false });
    const startDate = dateRange[0] ? dayjs(dateRange[0]).format("YYYY-MM-DD") : null;
      const endDate = dateRange[1] ? dayjs(dateRange[1]).format("YYYY-MM-DD") : null;
      try {
      const response = await instance.get(GETMERCHANTCARDTYPE, {
        params: {
          startDate,
          endDate,
        },
      });
      const responseData = response.data.data; // Adjust based on actual response structure
      setChartData(()=>processData(responseData) ); 
      // Ensure stats is set correctly
    } catch (e) {
      const errorMessage = e?.response?.data?.message || "Failed to get card types";
      showToastError(errorMessage);
    }
  };

  useEffect(() => {
    
      getCardType(dateRange);
    
  }, [dateRange]);

  
  return (
    <Box>
    {chartData.map((item, index)=>(
      <SimpleCard title="" key={index}>
      <Small color="text.secondary">{item.cardtype}</Small>
      <MatxProgressBar value={item.successfultransactioncount} color="primary" text={`Sucessful ${item.successfultransactioncount}`} />
      <MatxProgressBar value={item.failedtransactioncount} color="secondary" text={`Failed ${item.failedtransactioncount}`} />
    </SimpleCard>
    ))}
  </Box>
  );
}
