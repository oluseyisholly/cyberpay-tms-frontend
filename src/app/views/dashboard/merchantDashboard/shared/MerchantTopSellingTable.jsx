// import { Edit } from "@mui/icons-material";
import {
  Box,
  Card,
  Table,
  styled,
  TableRow,
  useTheme,
  TableBody,
  TableCell,
  // TableHead,
  // IconButton,
} from "@mui/material";
import { Paragraph } from "app/components/Typography";
import { MERCHANTTOPTENERRORS } from "app/auth/Constants";
import { useState, useEffect } from "react";
import { showToastError } from "app/components/Toast/ToastNotification";
import dayjs from "dayjs";
import { UseDateRange } from "app/contexts/DateRangeContext";
import apiCallForMerchant2 from "app/utils/merchantapicall2";

// STYLED COMPONENTS
const CardHeader = styled(Box)(() => ({
  display: "flex",
  paddingLeft: "24px",
  paddingRight: "24px",
  marginBottom: "12px",
  alignItems: "center",
  justifyContent: "space-between",
}));

const Title = styled("span")(() => ({
  fontSize: "1rem",
  fontWeight: "500",
  textTransform: "capitalize",
}));

const ProductTable = styled(Table)(() => ({
  minWidth: 400,
  whiteSpace: "pre",
  "& small": {
    width: 50,
    height: 15,
    borderRadius: 500,
    boxShadow: "0 0 2px 0 rgba(0, 0, 0, 0.12), 0 2px 2px 0 rgba(0, 0, 0, 0.24)",
  },
  "& td": { borderBottom: "none" },
  "& td:first-of-type": { paddingLeft: "16px !important" },
}));

const Small = styled("small")(({ bgcolor }) => ({
  width: 50,
  height: 15,
  color: "#fff",
  padding: "2px 8px",
  borderRadius: "4px",
  overflow: "hidden",
  background: bgcolor,
  boxShadow: "0 0 2px 0 rgba(0, 0, 0, 0.12), 0 2px 2px 0 rgba(0, 0, 0, 0.24)",
}));

export default function TopSellingTable() {
  const { palette } = useTheme();
  const {dateRange} = UseDateRange()
  const [chartData, setChartData] = useState([]);
  const bgError = palette.error.main;
  // const bgPrimary = palette.primary.main;
  const bgSecondary = palette.secondary.main;
  
  const getCardType = async (dateRange) => {
    const instance = apiCallForMerchant2({ useFormData: false });
    const startDate = dateRange[0] ? dayjs(dateRange[0]).format("YYYY-MM-DD") : null;
      const endDate = dateRange[1] ? dayjs(dateRange[1]).format("YYYY-MM-DD") : null;
      try {
      const response = await instance.get(MERCHANTTOPTENERRORS, {
        params: {
          startDate,
          endDate,
        },
      });
      const responseData = response.data.data; // Adjust based on actual response structure
      setChartData(responseData ); 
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
    <Card elevation={3} sx={{ pt: "20px", mb: 3 }}>
      <CardHeader>
        <Title>top 10 errors</Title>
        
      </CardHeader>

      <Box overflow="auto">
        <ProductTable>
          {/* <TableHead>
            <TableRow>
              <TableCell colSpan={4} sx={{ px: 3 }}>
                Name
              </TableCell>

              <TableCell colSpan={2} sx={{ px: 0 }}>
                Revenue
              </TableCell>

              <TableCell colSpan={2} sx={{ px: 0 }}>
                Stock Status
              </TableCell>

              <TableCell colSpan={1} sx={{ px: 0 }}>
                Action
              </TableCell>
            </TableRow>
          </TableHead> */}

          <TableBody>
            {chartData.map((product, index) => (
              <TableRow key={index} hover>
                <TableCell sx={{ px: 0 }} align="left" colSpan={2}>
                  {["91", "06"].includes(product.response_code) ? (
                    <Small bgcolor={bgError}>{product.response_code}</Small>
                  ) : (
                    <Small bgcolor={bgSecondary}>{product.transactioncount}</Small>
                  )}
                </TableCell>

                <TableCell
                  colSpan={4}
                  align="left"
                  sx={{ px: 0, textTransform: "capitalize" }}
                >
                  <Box display="flex" alignItems="center" gap={4}>
                    {/* <Avatar src={product.imgUrl} /> */}
                    <Paragraph>{product.responseMessage}</Paragraph>
                  </Box>
                </TableCell>

                <TableCell
                  align="left"
                  colSpan={2}
                  sx={{ px: 0, textTransform: "capitalize" }}
                >
                  {product.transactioncount > 999
                    ? (product.transactioncount / 1000).toFixed(1) + "k"
                    : product.transactioncount}
                </TableCell>

                {/* <TableCell sx={{ px: 0 }} colSpan={1}>
                  <IconButton>
                    <Edit color="primary" />
                  </IconButton>
                </TableCell> */}
              </TableRow>
            ))}
          </TableBody>
        </ProductTable>
      </Box>
    </Card>
  );
}

