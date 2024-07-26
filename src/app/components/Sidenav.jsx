import { Fragment } from "react";
import { styled } from "@mui/material/styles";
import Scrollbar from "react-perfect-scrollbar";
import { Button } from "@mui/material";
import { MatxVerticalNav } from "app/components";
import useSettings from "app/hooks/useSettings";
import { navigations } from "app/navigations";
import useAuth from "app/hooks/useAuth";

// STYLED COMPONENTS
const StyledScrollBar = styled(Scrollbar)(() => ({
  paddingLeft: "1rem",
  paddingRight: "1rem",
  position: "relative"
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
  [theme.breakpoints.up("lg")]: { display: "none" }
}));

const LogoutButtonWrapper = styled("div")({
  padding: "1rem",
  textAlign: "left" // Aligns the button to the left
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
          ...sidebarSettings
        }
      }
    });
  };
   // Retrieve user role and user type from session storage
   const userRole = sessionStorage.getItem("userRole");
   const userType = sessionStorage.getItem("userType");
 
   // Filter navigation items based on userRole and userType
   const filteredNavigations = navigations.map(navItem => {
     if (navItem.name === "SetUp" && userRole === "user" && userType === "maker") {
       return navItem; // Include the entire SetUp module
     } else if (navItem.name === "SetUp") {
       // Exclude the "Bank" item from SetUp if conditions are not met
       return {
         ...navItem,
         children: navItem.children.filter(child => child.name !== "Bank")
       };
     }
     return navItem;
   });

  return (
    <Fragment>
      <StyledScrollBar options={{ suppressScrollX: true }}>
        {children}
        <MatxVerticalNav items={filteredNavigations} />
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
