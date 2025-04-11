import { useEffect, useState } from "react";
import {
  ExpandLess,
  StarOutline,
  TrendingUp,
  CheckCircle,
} from "@mui/icons-material";
import { Card, Fab, Grid, lighten, styled, useTheme } from "@mui/material";
import { GETALLTRANSACTIONS, GETMERCHANTTRANSACTIONS } from "app/auth/Constants";
import { showToastError } from "app/components/Toast/ToastNotification";
import apiCall2 from "app/utils/apiCall2";
import dayjs from "dayjs";
import apiCallForMerchant2 from "app/utils/merchantapicall2";
import useAuth from "app/hooks/useAuth";
import { authRoles } from "app/auth/authRoles";

// STYLED COMPONENTS
const ContentBox = styled("div")(() => ({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
}));

const FabIcon = styled(Fab)(() => ({
  width: "44px !important",
  height: "44px !important",
  boxShadow: "none !important",
}));

const H3 = styled("h3")(() => ({
  margin: 0,
  fontWeight: "500",
  marginLeft: "12px",
}));

const H1 = styled("h1")(({ theme }) => ({
  margin: 0,
  flexGrow: 1,
  color: theme.palette.text.secondary,
}));

const Span = styled("span")(() => ({
  fontSize: "13px",
  marginLeft: "4px",
}));

const IconBox = styled("div")(() => ({
  width: 16,
  height: 16,
  color: "#fff",
  display: "flex",
  overflow: "hidden",
  borderRadius: "300px ",
  justifyContent: "center",
  "& .icon": { fontSize: "14px" },
}));

export default function StatCards2({ dateRange }) {
  const { palette } = useTheme();
  const bgError = lighten(palette.error.main, 0.85);
  const [loading, setLoading] = useState(false);
  const { role } = useAuth();


  // State for the fetched data
  const [stats, setStats] = useState({
    totalTransactions: 0,
    totalAmount: 0,
    totalPercentageDiff: 0,
    successfulTransactions: 0,
    successfulAmount: 0,
    successfulPercentageDiff: 0,
    failedTransactions: 0,
    failedAmount: 0,
    failedPercentageDiff: 0,
  });
  const getTransactionData = async () => {
    setLoading(true); // Start loading
    const instance = apiCall2({ useFormData: false });


    try {
      const response = await instance.get(
        authRoles.merchantRole === role
          ? GETMERCHANTTRANSACTIONS
          : GETALLTRANSACTIONS,
        {
          params: dateRange
            ? {
                startDate: dayjs(dateRange[0]).format("YYYY-MM-DD"),
                endDate: dayjs(dateRange[1]).format("YYYY-MM-DD"),
              }
            : {},
        }
      );
      const responseData = response.data.data;
      setStats({
        totalTransactions: responseData.total.count,
        totalAmount: responseData.total.amount,
        totalPercentageDiff: responseData.total.percentageDiff,
        successfulPercentageDiff: responseData.success.percentageDiff,
        successfulTransactions: responseData.success.count,
        successfulAmount: responseData.success.amount,
        failedTransactions: responseData.failed.count,
        failedAmount: responseData.failed.amount,
        failedPercentageDiff: responseData.failed.percentageDiff,
      });
    } catch (e) {
      const errorMessage =
        e?.response?.data?.message || "Failed to get all TransactionData";
      showToastError(errorMessage);
    } finally {
      setLoading(false); // End loading
    }
  };
  useEffect(() => {
    getTransactionData();
  }, [dateRange]);

  return (
    <Grid container spacing={3} sx={{ mb: 3 }}>
      {/* Total Transactions */}
      <Grid item xs={12} md={4}>
        <Card elevation={3} sx={{ p: 2 }}>
          <ContentBox>
            <FabIcon
              size="medium"
              sx={{ background: "rgba(9, 182, 109, 0.15)", zIndex: "1" }}
            >
              <TrendingUp color="success" />
            </FabIcon>
            <H3 color="#08ad6c">Total Transactions</H3>
            <Span color="#08ad6c">({stats.totalTransactions})</Span>
          </ContentBox>

          <ContentBox sx={{ pt: 2 }}>
            <H1>₦{Number(stats.totalAmount).toLocaleString()}</H1>
            <IconBox sx={{ backgroundColor: "success.main" }}>
              <ExpandLess className="icon" />
            </IconBox>
            <Span color="#08ad6c">
              {String(stats.totalPercentageDiff ?? "")}
            </Span>
          </ContentBox>
        </Card>
      </Grid>

      {/* Successful Transactions */}
      <Grid item xs={12} md={4}>
        <Card elevation={3} sx={{ p: 2 }}>
          <ContentBox>
            <FabIcon
              size="medium"
              sx={{ background: "rgba(9, 182, 109, 0.15)", zIndex: "1" }}
            >
              <CheckCircle color="success" />
            </FabIcon>
            <H3 color="#08ad6c">Successful Transactions</H3>
            <Span color="#08ad6c">({stats.successfulTransactions})</Span>
          </ContentBox>

          <ContentBox sx={{ pt: 2 }}>
            <H1>₦{Number(stats.successfulAmount).toLocaleString()}</H1>
            <IconBox sx={{ backgroundColor: "success.main" }}>
              <ExpandLess className="icon" />
            </IconBox>
            <Span color="#08ad6c">
              {String(stats.successfulPercentageDiff ?? "")}
            </Span>
          </ContentBox>
        </Card>
      </Grid>

      {/* Failed Transactions */}
      <Grid item xs={12} md={4}>
        <Card elevation={3} sx={{ p: 2 }}>
          <ContentBox>
            <FabIcon
              size="medium"
              sx={{ backgroundColor: bgError, overflow: "hidden", zIndex: "1" }}
            >
              <StarOutline color="error" />
            </FabIcon>
            <H3 color="error.main">Failed Transactions</H3>
            <Span color="error.main">({stats.failedTransactions})</Span>
          </ContentBox>

          <ContentBox sx={{ pt: 2 }}>
            <H1>₦{Number(stats.failedAmount).toLocaleString()}</H1>
            <IconBox sx={{ backgroundColor: "error.main" }}>
              <ExpandLess className="icon" />
            </IconBox>
            <Span color="error.main">
              {String(stats.failedPercentageDiff ?? "")}
            </Span>
          </ContentBox>
        </Card>
      </Grid>
    </Grid>
  );
}
