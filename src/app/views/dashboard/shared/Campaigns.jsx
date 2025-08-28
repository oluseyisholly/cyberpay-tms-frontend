import { useState, useEffect } from "react";
import apiCall2 from "app/utils/apiCall2";
import { showToastError } from "app/components/Toast/ToastNotification";
import dayjs from "dayjs";
import { GETCARDTYPE, GETMERCHANTCARDTYPE } from "app/auth/Constants";
import { Box } from "@mui/material";
import { Small } from "app/components/Typography";
import { MatxProgressBar, SimpleCard } from "app/components";
import { UseDateRange } from "app/contexts/DateRangeContext";
import useAuth from "app/hooks/useAuth";
import { authRoles } from "app/auth/authRoles";

export default function Campaigns({ dateRange }) {
  const [chartData, setChartData] = useState([]);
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
    const startDate = dateRange[0]
      ? dayjs(dateRange[0]).format("YYYY-MM-DD")
      : null;
    const endDate = dateRange[1]
      ? dayjs(dateRange[1]).format("YYYY-MM-DD")
      : null;

    const endpoint =
      authRoles.merchantRole === role ? GETMERCHANTCARDTYPE : GETCARDTYPE;
    try {
      const response = await instance.get(endpoint, {
        params: {
          startDate,
          endDate,
        },
      });

      const responseData = response.data.data; // Adjust based on actual response structure
      setChartData(() => processData(responseData));
      // Ensure stats is set correctly
    } catch (e) {
      // const errorMessage =
      //   e?.response?.data?.message || "Failed to get card types";
      // showToastError(errorMessage);
    }
  };

  useEffect(() => {
    getCardType(dateRange);
  }, [dateRange]);

  return (
    <Box>
      {chartData.map((item, index) => (
        <SimpleCard title="" key={index}>
          <Small color="text.secondary">{item.name}</Small>
          <MatxProgressBar
            value={percentage(item.successfultransactioncount, item.value)}
            color="success"
            text={`Sucessful ${percentage(
              item.successfultransactioncount,
              item.value
            )}`}
          />
          <MatxProgressBar
            value={percentage(item.failedtransactioncount, item.value)}
            color="error"
            text={`Failed ${percentage(
              item.failedtransactioncount,
              item.value
            )}`}
          />
        </SimpleCard>
      ))}
    </Box>
  );
}

const percentage = (value, total) => {
  const result = ((Number(value) / Number(total)) * 100).toFixed(1);

  return isNaN(result) ? 0 : result;
};
