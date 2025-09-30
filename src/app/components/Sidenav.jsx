import { Fragment } from "react";
import { styled } from "@mui/material/styles";
import Scrollbar from "react-perfect-scrollbar";
import { Button } from "@mui/material";
import { MatxVerticalNav } from "app/components";
import useSettings from "app/hooks/useSettings";
import { navigations } from "app/navigations";
import useAuth from "app/hooks/useAuth";
import {
  instantSettlementMerchantNavigations,
  merchantNavigations,
} from "app/merchantNavigation";

// STYLED COMPONENTS
const StyledScrollBar = styled(Scrollbar)(() => ({
  paddingLeft: "1rem",
  paddingRight: "1rem",
  position: "relative",
}));

const SideNavMobile = styled("div")(({ theme }) => ({
  position: "fixed",
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  zIndex: -1,
  width: "100vw",
  background: "rgba(0, 0, 0, 0.54)",
  [theme.breakpoints.up("lg")]: { display: "none" },
}));

const LogoutButtonWrapper = styled("div")({
  padding: "1rem",
  textAlign: "left", // Aligns the button to the left
});

export default function Sidenav({ children }) {
  const { settings, updateSettings } = useSettings();
  const { logout } = useAuth();

  const updateSidebarMode = (sidebarSettings) => {
    let activeLayoutSettingsName = settings.activeLayout + "Settings";
    let activeLayoutSettings = settings[activeLayoutSettingsName];

    updateSettings({
      ...settings,
      [activeLayoutSettingsName]: {
        ...activeLayoutSettings,
        leftSidebar: {
          ...activeLayoutSettings.leftSidebar,
          ...sidebarSettings,
        },
      },
    });
  };

  // Retrieve user role and user type from session storage
  const userRole =
    sessionStorage.getItem("userRole") ||
    sessionStorage.getItem("merchantuserRole");
  const userType = sessionStorage.getItem("userType");

  // Check if the current user is a merchant
  const isMerchant = userRole === "merchant";
  let isInstantSettlement = false;
  if (isMerchant) {
    isInstantSettlement = JSON.parse(
      sessionStorage.getItem("isInstantSettlement")
    );
  }

  // Filter navigation items based on userRole and userType
  const filteredNavigations = navigations
    .map((navItem) => {
      if (navItem.name === "SetUp" && navItem.children) {
        if (userType === "maker" && userRole === "user") {
          return navItem; // Show "SetUp" module for "maker"
        }
        return null; // Hide for other userTypes
      }

      if (navItem.name === "Instant Settlement" && navItem.children) {
        if (userType === "maker" && userRole === "user") {
          return navItem; // Show "SetUp" module for "maker"
        }
        return null; // Hide for other userTypes
      }

      if (navItem.name === "Host Management" && navItem.children) {
        if (userType === "maker" && userRole === "user") {
          return navItem; // Show "Host Management" for "maker"
        }
        return null; // Hide for other userTypes
      }

      if (
        navItem.name === "Management" &&
        navItem.children &&
        navItem.role === "admin"
      ) {
        if (userRole === "admin") {
          return navItem; // Show "Host Management" for "maker"
        }
        return null; // Hide for other userTypes
      }

      if (
        navItem.name === "Management" &&
        navItem.children &&
        navItem.role !== "admin"
      ) {
        if (userRole !== "admin") {
          return navItem; // Show "Host Management" for "maker"
        }
        return null; // Hide for other userTypes
      }

      if (
        navItem.name === "Pending" &&
        (userType !== "checker" || userRole == "bank")
      ) {
        return null; // Hide "Pending" module for non-checkers
      }

      return navItem;
    })
    .filter(Boolean); // Remove null values from the array

  const resolvedMerchantNavigations = isInstantSettlement
    ? instantSettlementMerchantNavigations
    : merchantNavigations;

  // Use merchantNavigations if the user is a merchant, otherwise use filteredNavigations
  const navData = isMerchant
    ? resolvedMerchantNavigations
    : filteredNavigations;

  return (
    <Fragment>
      <StyledScrollBar options={{ suppressScrollX: true }}>
        {children}
        <MatxVerticalNav items={navData} />
      </StyledScrollBar>

      <LogoutButtonWrapper>
        <Button onClick={logout} variant="contained" color="primary">
          Logout
        </Button>
      </LogoutButtonWrapper>

      <SideNavMobile onClick={() => updateSidebarMode({ mode: "close" })} />
    </Fragment>
  );
}
