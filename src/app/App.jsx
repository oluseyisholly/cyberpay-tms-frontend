import { useRoutes } from "react-router-dom";
import { ThemeProvider, CssBaseline } from "@mui/material";
import { StyledEngineProvider } from "@mui/material/styles";
import { MatxTheme } from "./components";
import { AuthProvider } from "./contexts/JWTAuthContext";
import SettingsProvider from "./contexts/SettingsContext";
import { DateProvider } from "./contexts/DateRangeContext";
import routes from "./routes";
import "../fake-db";
import { SnackbarProvider } from "notistack";
import ToastNotification from "./components/Toast/ToastNotification";
import "./App.css";
import { ProfileProvider } from "./contexts/ProfileContext";
import theme from "../theme";

export default function App() {
  const content = useRoutes(routes);

  return (
    <SnackbarProvider maxSnack={3}>
      <SettingsProvider>
        <AuthProvider>
          <DateProvider>
            <ProfileProvider>
              <MatxTheme>
                <StyledEngineProvider injectFirst>
                  <ThemeProvider theme={theme}>
                    <CssBaseline />
                    {content}
                  </ThemeProvider>
                </StyledEngineProvider>
                <ToastNotification />
              </MatxTheme>
            </ProfileProvider>
          </DateProvider>
        </AuthProvider>
      </SettingsProvider>
    </SnackbarProvider>
  );
}
