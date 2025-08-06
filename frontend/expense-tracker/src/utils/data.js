import {
  LuLayoutDashboard,
  LuHandCoins,
  LuWalletMinimal,
  LuLogOut,
} from "react-icons/lu";

export const SIDE_MENU_DATA = [
  {
    id: "01",
    label: "Dashboard",
    icon: LuLayoutDashboard,
    path: "/dashboard",
  },
  {
    id: "02",
    label: "Income",
    icon: LuWalletMinimal,
    path: "/income",
  },
  {
    id: "03",
    label: "Expense",
    icon: LuHandCoins,
    path: "/expense",
  },
  {
    id: "06",
    label: "Logout",
    icon: LuLogOut,
    path: "logout",
  },
];
export const BALANCE_DATA = (totalExpense, totalIncome, totalBalance) => {
  return [
    {
      name: "Total Balance",
      amount: totalBalance,
    },
    {
      name: "Total Expense",
      amount: totalExpense,
    },
    {
      name: "Total Income",
      amount: totalIncome,
    },
  ];
};
export const COLORS = [
  "#93c5fd", // blue-300 → Total Balance
  "#fca5a5", // red-300  → Total Expenses
  "#86efac",
];