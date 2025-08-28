import { Table, styled } from "@mui/material";

///table

const StyledTable = styled(Table)(() => ({
  whiteSpace: "pre",
  tableLayout: "auto",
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
}));

const Container = styled("div")(({ theme }) => ({
  margin: "30px",
  [theme.breakpoints.down("sm")]: { margin: "16px" },
  "& .breadcrumb": {
    marginBottom: "30px",
    [theme.breakpoints.down("sm")]: { marginBottom: "16px" },
  },
}));

const StyledButtonWrapper = styled("div")(({ theme }) => ({
  dispay: "flex",
  [theme.breakpoints.down("sm")]: {
    flexDirection: "column",
    width: "100%",

    "& button": {
      width: "100%",
    },
  },
}));

const StyledModalHeader = styled("div")(() => ({
  display: "flex",
  alignItems: "center",
  gap: "10px",
  "& h3": {
    fontSize: "25px",
    fontWeight: "700",
  },
  "& svg": {
    fontSize: "37px",
  },
}));

const StyledTableSection1 = styled("section")(({ theme }) => ({
  paddingBlock: "30px",
  display: "flex",
  gap: "20px",
  alignItems: "center",
  justifyContent: "space-between",
  flexWrap: "wrap",
  width: "100%",
  "& > div": {
    display: "flex",
    gap: "12px",
  },

  "&  .searchwrapper": {
    maxWidth: "250px",
    [theme.breakpoints.down("sm")]: { maxWidth: "700px" },
  },
}));

const OtpInputInner = styled("input")((props) => ({
  ...props,
  // maxWidth: "40px!important",
  width: "100%!important",
  height: "50px",
  borderRadius: "5px",
  border: "1px solid black",
  fontSize: "20px",
}));

const OtpSpan = styled("div")((props) => ({
  ...props,
  // maxWidth: "40px!important",
  width: "70px",
  height: "1px",
  margin: "10px",
  borderBlockStart: "2px solid black",
}));

const Anchor = styled("button")((props) => ({
  ...props,
  background: "none",
  border: "none",
  padding: 0,
  margin: 0,
  font: "inherit",
  pointerEvents: "auto",

  cursor: "pointer",
  color: "#3498db",
  textDecoration: "underline",
  "&:disabled": {
    color: "lightgray",
    cursor: "not-allowed",
  },
}));

const AnchorWrapper = styled("p")((props) => ({
  ...props,
  marginBlock: "10px",
  textAlign: "center",

  // maxWidth: "40px!important",
}));

const TimerWrapper = styled("div")((props) => ({
  ...props,
  paddingTop: "10px",
  textAlign: "center",

  // maxWidth: "40px!important",
}));

const StyledViewBody = styled("div")(() => ({
  paddingBlock: "20px",
  width: " 100%",

  "& div": {
    display: "flex",
    paddingBlock: "2px",
    justifyContent: "space-between",
    alignItem: "center",
    borderBottom: "solid 1px #d9d9d9",
  },

  "& h4": {
    margin: "0px",
  },

  "& .balance > span": {
    fontSize: "20px",
    fontWeight: "bold",
  },
}));

const StyledFooter = styled("div")({
  display: "flex",
  justifyContent: "end",
});

export {
  StyledTable,
  Container,
  StyledModalHeader,
  StyledTableSection1,
  StyledButtonWrapper,
  OtpInputInner,
  OtpSpan,
  Anchor,
  AnchorWrapper,
  TimerWrapper,
  StyledViewBody,
  StyledFooter
};
