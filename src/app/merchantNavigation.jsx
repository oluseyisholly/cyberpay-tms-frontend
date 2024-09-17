export const merchantNavigations = [
  { name: "Dashboard", path: "/merchant-dashboard", icon: "dashboard" },
  {
    name: "Transactions",
    icon: "receipt_long",
    children: [
      { name: "All Transactions", path: "processing/merchanttransactions", iconText: "AT" },
      { name: "Pending Transactions", path: "/merchant/transactions/pending", iconText: "PT" },
      { name: "Completed Transactions", path: "/merchant/transactions/completed", iconText: "CT" },
    ],
  },
  {
    name: "Inventory",
    icon: "inventory_2",
    children: [
      { name: "Products", path: "/merchant/inventory/products", iconText: "P" },
      { name: "Stock Levels", path: "/merchant/inventory/stock-levels", iconText: "SL" },
    ],
  },
  {
    name: "Orders",
    icon: "shopping_cart",
    children: [
      { name: "All Orders", path: "/merchant/orders", iconText: "AO" },
      { name: "Pending Orders", path: "/merchant/orders/pending", iconText: "PO" },
      { name: "Completed Orders", path: "/merchant/orders/completed", iconText: "CO" },
    ],
  },
  {
    name: "Settings",
    icon: "settings",
    children: [
      { name: "Profile Settings", path: "/merchant/settings/profile", iconText: "PS" },
      { name: "Security Settings", path: "/merchant/settings/security", iconText: "SS" },
    ],
  },
];
