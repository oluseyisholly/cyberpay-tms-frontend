import { Box, Card, Grid, IconButton, styled, Tooltip } from "@mui/material";
import {
  // AttachMoney,
  // Group,
  // ShoppingCart,
  // Store,
  ArrowRightAlt,
  SettingsCell,
  SpeakerPhone,
  Vibration,
  SyncDisabled,
} from "@mui/icons-material";
import { Small } from "app/components/Typography";
import apiCall2 from "app/utils/apiCall2";
import { showToastError } from "app/components/Toast/ToastNotification";
import { GETMERCHANTTERMINALSUMMARY, GETTERMINALSUMMARY } from "app/auth/Constants";
import { useState, useEffect } from "react";
import useAuth from "app/hooks/useAuth";
import { authRoles } from "app/auth/authRoles";

// STYLED COMPONENTS
const StyledCard = styled(Card)(({ theme }) => ({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  justifyContent: "space-between",
  padding: "24px !important",
  background: theme.palette.background.paper,
  [theme.breakpoints.down("sm")]: { padding: "16px !important" },
}));

const ContentBox = styled(Box)(({ theme }) => ({
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  "& small": { color: theme.palette.text.secondary },
  "& .icon": {
    opacity: 0.6,
    fontSize: "44px",
    color: theme.palette.primary.main,
  },
}));

const Heading = styled("h6")(({ theme }) => ({
  margin: 0,
  marginTop: "4px",
  fontSize: "14px",
  fontWeight: "500",
  color: theme.palette.primary.main,
}));

export default function StatCards({dateRange}) {
 
  const [loading, setLoading] = useState(false); 
  const {role} = useAuth();

  const [stats, setStats] = useState({
    all: 0,
    blocked: 0,
    active: 0,
    inactive: 0,
  });
  const getTerminalSummary = async () => {
    setLoading(true); // Start loading
    const instance = apiCall2({ useFormData: false });

    const endpoint = authRoles.merchantRole === role
                  ? GETMERCHANTTERMINALSUMMARY
                  : GETTERMINALSUMMARY
    try {
      const response = await instance.get(endpoint);
      const responseData = response.data.data
      setStats({
        all: responseData.all,
        active: responseData.active,
        blocked: responseData.blocked,
        inactive: responseData.inactive,
      });

    } catch (e) {
      // const errorMessage = e?.response?.data?.message || "Failed to get all Terminal";
      // showToastError(errorMessage);
    } finally {
      setLoading(false); // End loading
    }
  };
  useEffect(() => {
    getTerminalSummary();
  }, []);
  const cardList = [
    { name: "Terminals", amount: stats.all, Icon: SettingsCell },
    { name: "Active Terminals", amount: stats.active, Icon: SpeakerPhone },
    {
      name: "Inactive Terminals",
      amount: stats.inactive,
      Icon: Vibration,
    },
    { name: "Blocked Terminals", amount: stats.blocked, Icon: SyncDisabled },
    // { name: "New Leads", amount: 3050, Icon: Group },
    // { name: "This week Sales", amount: "$80,500", Icon: AttachMoney },
    // { name: "Inventory Status", amount: "8.5% Stock Surplus", Icon: Store },
    // { name: "Orders to deliver", amount: "305 Orders", Icon: ShoppingCart }
  ];

  return (
    <Grid container spacing={3} sx={{ mb: "24px" }}>
      {cardList.map(({ amount, Icon, name }) => (
        <Grid item xs={12} md={6} key={name}>
          <StyledCard elevation={6}>
            <ContentBox>
              <Icon className="icon" />

              <Box ml="12px">
                <Small>{name}</Small>
                <Heading>{amount}</Heading>
              </Box>
            </ContentBox>

            <Tooltip title="View Details" placement="top">
              <IconButton>
                {/* <ArrowRightAlt /> */}
              </IconButton>
            </Tooltip>
          </StyledCard>
        </Grid>
      ))}
    </Grid>
  );
}
