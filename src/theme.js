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
  },
});

export default theme;
