import { useRoutes } from "react-router-dom";
import CssBaseline from "@mui/material/CssBaseline";

import { MatxTheme } from "./components";
// ALL CONTEXTS
import { AuthProvider } from "./contexts/JWTAuthContext";
import SettingsProvider from "./contexts/SettingsContext";
import { DateProvider } from "./contexts/DateRangeContext";
// ROUTES
import routes from "./routes";
// FAKE SERVER
import "../fake-db";
import { SnackbarProvider } from "notistack";
import ToastNotification from "./components/Toast/ToastNotification";
import './App.css'; 
import { ProfileProvider } from "./contexts/ProfileContext";
export default function App() {
  const content = useRoutes(routes);

  return (
  
    <SnackbarProvider maxSnack={3}>
      <SettingsProvider>
        <AuthProvider>
          <DateProvider>
          <ProfileProvider>
          <MatxTheme>
            <CssBaseline />
            {content}
            <ToastNotification/>
          </MatxTheme>
          </ProfileProvider>
          </DateProvider>
        </AuthProvider>
      </SettingsProvider>
    </SnackbarProvider>
  );
}
