import { Table, styled } from "@mui/material";

///table

const StyledTable = styled(Table)(() => ({
    whiteSpace: "pre",
    tableLayout: 'auto',
    "& thead": {
      "& tr": {
        "& th": {
          paddingLeft: 5,
          paddingRight: 5,
          fontSize: "14px",
          wordBreak: "normal",
        },
      },
    },
    "& tbody": {
      "& tr": {
        "& td": {
          paddingLeft: 5,
          wordBreak: "normal",
          // whiteSpace: "nowrap",
          overflow: "hidden",
          textOverflow: "ellipsis",
        },
      },
    },
  }))

  export default StyledTable