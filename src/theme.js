// theme.ts
import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  // palette: {
  //   mode: "light", // or 'dark'
  //   primary: {
  //     main: "#1976d2",
  //   },
  //   secondary: {
  //     main: "#9c27b0",
  //   },
  //   background: {
  //     default: "#f5f5f5",
  //   },
  // },
  // typography: {
  //   fontFamily: ['"Roboto"', "sans-serif"].join(","),
  //   h1: { fontSize: "2rem" },
  //   body1: { fontSize: "1rem" },
  // },
  // shape: {
  //   borderRadius: 8,
  // },
  components: {
    MuiTabPanel: {
      styleOverrides: {
        root: {
          textTransform: "none",
          margin: "0px",
          padding: "0px",
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          backgroundColor: "rgb(255, 255, 255)",
          color: "rgb(52, 49, 76)",
          boxShadow:
            "0px 3px 3px -2px rgba(0,0,0,0.06), 0px 3px 4px 0px rgba(0,0,0,0.04), 0px 1px 8px 0px rgba(0,0,0,0.04)",
          transition: "box-shadow 300ms cubic-bezier(0.4, 0, 0.2, 1)",
          overflow: "hidden",
          borderRadius: "8px",
          padding: "16px",
        },
      },
    },
  },
});

export default theme;
