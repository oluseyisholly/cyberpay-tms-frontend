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
const VerifyLogin = Loadable(
  lazy(() => import("app/views/sessions/verifyLogin"))
);
const MerchantVerifyLogin = Loadable(
  lazy(() => import("app/views/sessions/merchantVerifyLogin"))
);

const MerchantLogin = Loadable(
  lazy(() => import("app/views/sessions/MerchantLogin"))
);

const JwtRegister = Loadable(
  lazy(() => import("app/views/sessions/JwtRegister"))
);
const ForgotPassword = Loadable(
  lazy(() => import("app/views/sessions/ForgotPassword"))
);
const ForgotMerchantPassword = Loadable(
  lazy(() => import("app/views/sessions/ForgotMerchantPassword"))
);
const CreatePassword = Loadable(
  lazy(() => import("app/views/sessions/CreateUserPassword"))
);
const CreateMerchantPassword = Loadable(
  lazy(() =>
    import(
      "app/views/dashboard/merchantDashboard/sessions/CreateMerchantPassword"
    )
  )
);
// E-CHART PAGE
const AppEchart = Loadable(
  lazy(() => import("app/views/charts/echarts/AppEchart"))
);
// DASHBOARD PAGE
const Analytics = Loadable(lazy(() => import("app/views/dashboard/Analytics")));
const MerchantAnalytics = Loadable(
  lazy(() => import("app/views/dashboard/merchantDashboard/merchantAnalytics"))
);
const Transaction = Loadable(
  lazy(() => import("app/views/processing/transactions"))
);
const MerchantTransaction = Loadable(
  lazy(() =>
    import(
      "app/views/dashboard/merchantDashboard/processing/Merchanttransactions/index"
    )
  )
);
const CallHome = Loadable(lazy(() => import("app/views/processing/callhome")));
const MerchantCallHome = Loadable(
  lazy(() =>
    import(
      "app/views/dashboard/merchantDashboard/processing/Merchantcallhome/index"
    )
  )
);
const BankTransfer = Loadable(
  lazy(() => import("app/views/processing/banktransfer"))
);
const MerchantBankTransfer = Loadable(
  lazy(() =>
    import(
      "app/views/dashboard/merchantDashboard/processing/MerchantBanktransfer/index"
    )
  )
);
const VirtualAccount = Loadable(
  lazy(() => import("app/views/processing/virtualaccount"))
);
const TransportTransactions = Loadable(
  lazy(() => import("app/views/processing/transport-transactions"))
);
const AllUsers = Loadable(lazy(() => import("app/views/management/allUsers")));
const Upgrade = Loadable(lazy(() => import("app/views/setUp/upgrade")));

const Profile = Loadable(lazy(() => import("app/views/setUp/profile")));

const Reciept = Loadable(lazy(() => import("app/views/setUp/reciept")));

const AuditTrail = Loadable(lazy(() => import("app/views/setUp/auditTrail")));

const Merchant = Loadable(lazy(() => import("app/views/setUp/merchant")));

const Currency = Loadable(lazy(() => import("app/views/setUp/currency")));

const Terminal = Loadable(lazy(() => import("app/views/setUp/terminals")));
const PendingTerminal = Loadable(
  lazy(() => import("app/views/pending/terminal"))
);
const PendingMerchant = Loadable(
  lazy(() => import("app/views/pending/merchants"))
);
const PendingBankUsers = Loadable(
  lazy(() => import("app/views/pending/bankusers"))
);
// const Stock = Loadable(
//   lazy(() => import("app/views/setUp/stock"))
//   );

const Bank = Loadable(lazy(() => import("app/views/setUp/banks")));
const Logo = Loadable(lazy(() => import("app/views/setUp/logo")));
const Broadcast = Loadable(lazy(() => import("app/views/setUp/broadcast")));
const CallHomeSetup = Loadable(lazy(() => import("app/views/setUp/callHome")));

const HostKeys = Loadable(lazy(() => import("app/views/setUp/hostKeys")));
const Host = Loadable(lazy(() => import("app/views/setUp/hosts")));
const BankUsers = Loadable(lazy(() => import("app/views/setUp/bankUsers")));
const Communications = Loadable(
  lazy(() => import("app/views/setUp/communications"))
);

const ModifyDetails = Loadable(
  lazy(() => import("app/views/management/modifyDetails"))
);

const NewUser = Loadable(lazy(() => import("app/views/management/newUser")));
const AdminUser = Loadable(lazy(() => import("app/views/management/newAdmin")));
const ChangePassword = Loadable(
  lazy(() => import("app/views/management/changePassword"))
);
const ChangemerchantPassword = Loadable(
  lazy(() => import("app/views/dashboard/merchantDashboard/changePassword"))
);

const AllAdmin = Loadable(lazy(() => import("app/views/management/allAdmin")));

const InstantSettlementTerminal = Loadable(
  lazy(() => import("app/views/instantSettlement/terminal/merchantTerminals"))
);

const InstantSettlementMerchantTerminal = Loadable(
  lazy(() => import("app/views/instantSettlement/terminal"))
);

const InstantSettlementMerchant = Loadable(
  lazy(() => import("app/views/instantSettlement/merchant"))
);

const InstantSettlementMerchantWalletHistory = Loadable(
  lazy(() => import("app/views/instantSettlement/walletHistory"))
);

const ReportScheduler = Loadable(
  lazy(() => import("app/views/setUp/reportScheduler"))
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
      {
        path: "/dashboard/default",
        element: <Analytics />,
        auth: authRoles.admin,
      },
      {
        path: "/merchant-dashboard",
        element: <Analytics />,
        auth: authRoles.merchant,
      },
      // e-chart route
      {
        path: "/charts/echarts",
        element: <AppEchart />,
        auth: authRoles.editor,
      },

      { path: "/setUp/profile", element: <Profile /> },
      { path: "/setUp/reciept", element: <Reciept /> },
      { path: "/setUp/audit-trials", element: <AuditTrail /> },
      { path: "/setUp/currency", element: <Currency /> },
      { path: "/setUp/merchants", element: <Merchant /> },
      { path: "/setUp/terminals", element: <Terminal /> },
      { path: "/pending/terminal", element: <PendingTerminal /> },
      { path: "/pending/merchants", element: <PendingMerchant /> },
      { path: "/pending/bankusers", element: <PendingBankUsers /> },
      // { path: "/setUp/stock" , element: <Stock /> },
      { path: "/setUp/bank", element: <Bank /> },
      { path: "/setUp/logo", element: <Logo /> },
      { path: "/setUp/broadcast", element: <Broadcast /> },
      { path: "/setUp/call-home", element: <CallHomeSetup /> },
      { path: "/processing/transactions", element: <Transaction /> },
      { path: "processing/merchantTransactions", element: <Transaction /> },
      { path: "/processing/callhome", element: <CallHome /> },
      { path: "processing/merchantCallhome", element: <CallHome /> },
      { path: "/processing/banktransfer", element: <BankTransfer /> },
      { path: "processing/merchantBankTransfer", element: <BankTransfer /> },
      {
        path: "/processing/transport-transactions",
        element: <TransportTransactions />,
      },
      { path: "/processing/virtualaccount", element: <VirtualAccount /> },
      { path: "/management/users/all", element: <AllUsers /> },
      { path: "/setUp/upgrade", element: <Upgrade /> },
      { path: "/setUp/host-keys", element: <HostKeys /> },
      { path: "/setUp/hosts", element: <Host /> },
      { path: "/setUp/bank-users", element: <BankUsers /> },
      { path: "/setUp/communications", element: <Communications /> },
      { path: "/setUp/report-scheduler", element: <ReportScheduler /> },
      { path: "/management/modify-details", element: <ModifyDetails /> },

      { path: "/management/users/new", element: <NewUser /> },
      { path: "/management/admin-users/new", element: <AdminUser /> },
      { path: "/management/change-password", element: <ChangePassword /> },
      {
        path: "/merchant/change-password",
        element: <ChangemerchantPassword />,
      },
      { path: "/management/admin/all", element: <AllAdmin /> },

      {
        path: "/instant-settlement/terminals",
        element: <InstantSettlementTerminal />,
      },
      {
        path: "/instant-settlement/merchant/terminals/:id",
        element: <InstantSettlementTerminal />,
      },
      {
        path: "/instant-settlement/merchants",
        element: <InstantSettlementMerchant />,
      },
      {
        path: "/instant-settlement/merchants/wallet-history/:id",
        element: <InstantSettlementMerchantWalletHistory />,
      },
      {
        path: "/instant-settlement/wallet",
        element: <InstantSettlementMerchantWalletHistory />,
      },
    ],
  },

  // session pages route
  { path: "/session/404", element: <NotFound /> },
  { path: "/", element: <JwtLogin /> },
  { path: "/merchant/login", element: <MerchantLogin /> },
  { path: "/login-verify", element: <VerifyLogin /> },
  { path: "/merchant/login-verify", element: <MerchantVerifyLogin /> },

  { path: "/session/signup", element: <JwtRegister /> },
  { path: "/session/forgot-password", element: <ForgotPassword /> },
  {
    path: "/session/forgot-merchant-password",
    element: <ForgotMerchantPassword />,
  },
  { path: "/session/create-password", element: <CreatePassword /> },
  {
    path: "/session/create-merchant-password",
    element: <CreateMerchantPassword />,
  },
  { path: "/dashboard/default", element: <Navigate to="dashboard/default" /> },
  { path: "*", element: <NotFound /> },
];

export default routes;
