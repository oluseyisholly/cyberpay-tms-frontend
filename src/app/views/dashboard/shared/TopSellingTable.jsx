// import { Edit } from "@mui/icons-material";
import {
  Box,
  Card,
  Table,
  Select,
  // Avatar,
  styled,
  TableRow,
  useTheme,
  MenuItem,
  TableBody,
  TableCell,
  // TableHead,
  // IconButton,
} from "@mui/material";
import { Paragraph } from "app/components/Typography";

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
  const bgError = palette.error.main;
  // const bgPrimary = palette.primary.main;
  const bgSecondary = palette.secondary.main;

  return (
    <Card elevation={3} sx={{ pt: "20px", mb: 3 }}>
      <CardHeader>
        <Title>top 10 errors</Title>
        <Select size="small" defaultValue="this_month">
          <MenuItem value="this_month">Today</MenuItem>
          <MenuItem value="last_month">Yesterday</MenuItem>
        </Select>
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
            {errorList.map((product, index) => (
              <TableRow key={index} hover>
                <TableCell sx={{ px: 0 }} align="left" colSpan={2}>
                  {["91", "06"].includes(product.code) ? (
                    <Small bgcolor={bgError}>{product.code}</Small>
                  ) : (
                    <Small bgcolor={bgSecondary}>{product.code}</Small>
                  )}
                </TableCell>

                <TableCell
                  colSpan={4}
                  align="left"
                  sx={{ px: 0, textTransform: "capitalize" }}
                >
                  <Box display="flex" alignItems="center" gap={4}>
                    {/* <Avatar src={product.imgUrl} /> */}
                    <Paragraph>{product.name}</Paragraph>
                  </Box>
                </TableCell>

                <TableCell
                  align="left"
                  colSpan={2}
                  sx={{ px: 0, textTransform: "capitalize" }}
                >
                  {product.count > 999
                    ? (product.count / 1000).toFixed(1) + "k"
                    : product.count}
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

const errorList = [
  {
    imgUrl: "/assets/images/products/headphone-2.jpg",
    name: "Issuer or Switch Inoperative",
    count: 100,
    available: 15,
    code: "91",
  },
  {
    imgUrl: "/assets/images/products/headphone-3.jpg",
    name: "Insufficient Funds",
    count: 1500,
    available: 30,
    code: "51",
  },
  {
    imgUrl: "/assets/images/products/iphone-2.jpg",
    name: "Incorrect Pin",
    count: 1900,
    available: 35,
    code: "55",
  },
  {
    imgUrl: "/assets/images/products/iphone-1.jpg",
    name: "Error",
    count: 100,
    available: 0,
    code: "06",
  },
  {
    imgUrl: "/assets/images/products/headphone-3.jpg",
    name: "Format Error",
    count: 1190,
    available: 5,
    code: "30",
  },
];
