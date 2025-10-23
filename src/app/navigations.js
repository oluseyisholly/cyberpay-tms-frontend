export const navigations = [
  { name: "Dashboard", path: "/dashboard/default", icon: "dashboard" },
  {
    name: "Processing",
    icon: "credit_card",
    children: [
      {
        name: "Transactions",
        iconText: "SI",
        path: "/processing/transactions",
      },
      {
        name: "Transport Transactions",
        iconText: "SI",
        path: "/processing/transport-transactions",
      },
      { name: "Call Home", iconText: "SI", path: "/processing/callhome" },
      {
        name: "Bank Transfer",
        iconText: "SI",
        path: "/processing/banktransfer",
      },
    ],
  },
  {
    name: "SetUp",
    icon: "settings",
    children: [
      { name: "Terminals", iconText: "SI", path: "/setUp/terminals" },
      { name: "Profile", iconText: "SI", path: "/setUp/profile" },
      { name: "Merchants", iconText: "SI", path: "/setUp/merchants" },
      {
        name: "Virtual Account",
        iconText: "SI",
        path: "/processing/virtualaccount",
      },
      { name: "Audit Trails", iconText: "SI", path: "/setUp/audit-trials" },

      { name: "Reciept", iconText: "SI", path: "/setUp/reciept" },
      { name: "Logo", iconText: "SI", path: "/setUp/logo" },
      { name: "Bank", iconText: "SI", path: "/setUp/bank" },

      { name: "Call Home", iconText: "SI", path: "/setUp/call-home" },
      { name: "BroadCast", iconText: "SI", path: "/setUp/broadcast" },
      { name: "Upgrade", iconText: "SI", path: "/setUp/upgrade " },
      { name: "Report Scheduler", iconText: "SI", path: "/setUp/report-scheduler" },
      // { name: "Stock", iconText: "SI", path: "/setUp/stock" },
      { name: "Bank Users", iconText: "SI", path: "/setUp/bank-users" },
      { name: "Communications", iconText: "SI", path: "/setUp/communications" },
      { name: "Currency", iconText: "SI", path: "/setUp/currency" },
    ],
  },
  {
    name: "Pending",
    icon: "lock",
    children: [
      { name: "Terminal", iconText: "SI", path: "/pending/terminal" },
      { name: "Merchants", iconText: "SI", path: "/pending/merchants" },
      { name: "Bank Users", iconText: "SI", path: "/pending/bankusers" },
    ],
  },

  {
    name: "Instant Settlement",
    icon: "https",
    children: [
      { name: "Merchants", iconText: "SI", path: "/instant-settlement/merchants" },
      { name: "Terminals", iconText: "SI", path: "/instant-settlement/terminals" },
    ],
  },

  {
    name: "Host Management",
    icon: "https",
    children: [
      { name: "Host Keys", iconText: "SI", path: "/setUp/host-keys" },
      { name: "Hosts", iconText: "SI", path: "/setUp/hosts" },
    ],
  },

  {
    name: "Management",
    icon: "people",
    role: "admin",
    children: [
      {
        id: 1,
        name: "All Users",
        iconText: "SI",
        path: "/management/users/all",
      },
      {
        id: 2,
        name: "All Admin",
        iconText: "SI",
        path: "/management/admin/all",
      },
      {
        id: 4,
        name: "New User",
        iconText: "SI",
        path: "/management/users/new",
      },
      {
        id: 5,
        name: "Admin User",
        iconText: "SI",
        path: "/management/admin-users/new",
      },
      {
        id: 6,
        name: "Change Password",
        iconText: "SI",
        path: "/management/change-password",
      },
    ],
  },

  {
    name: "Management",
    icon: "people",
    children: [
      {
        id: 3,
        name: "Modify Details",
        iconText: "SI",
        path: "/management/modify-details",
      },
      {
        id: 6,
        name: "Change Password",
        iconText: "SI",
        path: "/management/change-password",
      },
    ],
  },
  // { label: "PAGES", type: "label" },
  // {
  //   name: "Session/Auth",
  //   icon: "security",
  //   children: [
  //     { name: "Sign in", iconText: "SI", path: "/session/signin" },
  //     { name: "Sign up", iconText: "SU", path: "/session/signup" },
  //     {
  //       name: "Forgot Password",
  //       iconText: "FP",
  //       path: "/session/forgot-password",
  //     },
  //     { name: "Error", iconText: "404", path: "/session/404" },
  //   ],
  // },
  // { label: "Components", type: "label" },
  // {
  //   name: "Components",
  //   icon: "favorite",
  //   badge: { value: "30+", color: "secondary" },
  //   children: [
  //     { name: "Auto Complete", path: "/material/autocomplete", iconText: "A" },
  //     { name: "Buttons", path: "/material/buttons", iconText: "B" },
  //     { name: "Checkbox", path: "/material/checkbox", iconText: "C" },
  //     { name: "Dialog", path: "/material/dialog", iconText: "D" },
  //     {
  //       name: "Expansion Panel",
  //       path: "/material/expansion-panel",
  //       iconText: "E",
  //     },
  //     { name: "Form", path: "/material/form", iconText: "F" },
  //     { name: "Icons", path: "/material/icons", iconText: "I" },
  //     { name: "Menu", path: "/material/menu", iconText: "M" },
  //     { name: "Progress", path: "/material/progress", iconText: "P" },
  //     { name: "Radio", path: "/material/radio", iconText: "R" },
  //     { name: "Switch", path: "/material/switch", iconText: "S" },
  //     { name: "Slider", path: "/material/slider", iconText: "S" },
  //     { name: "Snackbar", path: "/material/snackbar", iconText: "S" },
  //     { name: "Table", path: "/material/table", iconText: "T" },
  //   ],
  // },
  // {
  //   name: "Charts",
  //   icon: "trending_up",
  //   children: [{ name: "Echarts", path: "/charts/echarts", iconText: "E" }],
  // },
  // {
  //   name: "Documentation",
  //   icon: "launch",
  //   type: "extLink",
  //   path: "http://demos.ui-lib.com/matx-react-doc/",
  // },
];
