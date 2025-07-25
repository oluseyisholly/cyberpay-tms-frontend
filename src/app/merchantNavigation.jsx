export const merchantNavigations = [
  { name: "Dashboard", path: "/merchant-dashboard", icon: "dashboard" },
  {
    name: "Processing",
    icon: "receipt_long",
    children: [
      {
        name: "All Transactions",
        path: "processing/merchantTransactions",
        iconText: "AT",
      },
      {
        name: "Call Home",
        path: "processing/merchantCallhome",
        iconText: "PT",
      },
      {
        name: "Bank Transfer",
        path: "processing/merchantBankTransfer",
        iconText: "CT",
      },
    ],
  },

  {
    name: "Management",
    icon: "people",
    children: [
      // { name: "Notification", iconText: "NT", path: "/management/notification" },
      {
        name: "Change Password",
        iconText: "CP",
        path: "/merchant/change-password",
      },
    ],
  },
];

export const instantSettlementMerchantNavigations = [
  ...merchantNavigations,
  {
    name: "Instant Settlement",
    icon: "https",
    children: [
      {
        name: "Terminals",
        iconText: "SI",
        path: "/instant-settlement/terminals",
      },
      {
        name: "Payout",
        iconText: "SI",
        path: "/instant-settlement/payout",
      },
      {
        name: "Wallet History",
        iconText: "SI",
        path: "/instant-settlement/merchants/wallet-history",
      },
    ],
  },
];
