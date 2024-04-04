import { lazy } from "react";
import { Navigate } from "react-router-dom";

import AuthGuard from "./auth/AuthGuard";
import { authRoles } from "./auth/authRoles";

import Loadable from "./components/Loadable";
import MatxLayout from "./components/MatxLayout/MatxLayout";

import materialRoutes from "app/views/material-kit/MaterialRoutes";


// SESSION PAGES
const NotFound = Loadable(lazy(() => import("app/views/sessions/NotFound")));
const JwtLogin = Loadable(lazy(() => import("app/views/sessions/JwtLogin")));
const JwtRegister = Loadable(lazy(() => import("app/views/sessions/JwtRegister")));
const ForgotPassword = Loadable(lazy(() => import("app/views/sessions/ForgotPassword")));
// E-CHART PAGE
const AppEchart = Loadable(lazy(() => import("app/views/charts/echarts/AppEchart")));
// DASHBOARD PAGE
const Analytics = Loadable(lazy(() => import("app/views/dashboard/Analytics")));
const Transaction = Loadable(
  lazy(() => import("app/views/processing/transactions"))
);
const CallHome = Loadable(
  lazy(() => import("app/views/processing/callhome"))
);
const AllUsers = Loadable(
  lazy(() => import("app/views/management/allUsers"))
);
const Upgrade = Loadable(
  lazy(() => import("app/views/setUp/upgrade"))
);



const BankUsers = Loadable(
  lazy(() => import("app/views/setUp/bankUsers"))
);

const HostKeys = Loadable(
  lazy(() => import("app/views/setUp/hostKeys"))
);

const Hosts = Loadable(
  lazy(() => import("app/views/setUp/hosts"))
);
const Communications = Loadable(
  lazy(() => import("app/views/setUp/communications"))
);

const Bank = Loadable(
  lazy(() => import("app/views/setUp/banks"))
);
const Logo = Loadable(
  lazy(() => import("app/views/setUp/logo"))
);
const Broadcast = Loadable(
  lazy(() => import("app/views/setUp/broadcast"))
);
const CallHomeSetup = Loadable(
  lazy(() => import("app/views/setUp/callHome"))
);
const routes = [
  {
    element: (
      <AuthGuard>
        <MatxLayout />
      </AuthGuard>
    ),
    children: [
      ...materialRoutes,
      // dashboard route
      { path: "/dashboard/default", element: <Analytics />, auth: authRoles.admin },
      // e-chart route
      {
        path: "/charts/echarts",
        element: <AppEchart />,
        auth: authRoles.editor,
      },

      { path: "/setUp/bank-users" , element: <BankUsers /> },
      { path: "/setUp/host-keys" , element: <HostKeys /> },
      { path: "/setUp/hosts" , element: <Hosts /> },
      { path: "/setUp/communications" , element: <Communications /> },
      { path: "/setUp/bank" , element: <Bank /> },
      { path: "/setUp/logo" , element: <Logo /> },
      { path: "/setUp/broadcast" , element: <Broadcast /> },
      { path: "/setUp/call-home" , element: <CallHomeSetup /> },
      { path: "/processing/transactions", element: <Transaction /> },
      { path: "/processing/callhome" , element: <CallHome /> },
      { path: "/management/users/all" , element: <AllUsers /> },
      { path: "/setUp/upgrade" , element: <Upgrade /> },
    ],
  },

  // session pages route
  { path: "/session/404", element: <NotFound /> },
  { path: "/session/signin", element: <JwtLogin /> },
  { path: "/session/signup", element: <JwtRegister /> },
  { path: "/session/forgot-password", element: <ForgotPassword /> },

  { path: "/", element: <Navigate to="dashboard/default" /> },
  { path: "*", element: <NotFound /> }
];

export default routes;
