import {
  LuLayoutDashboard,
  LuHandCoins,
  LuWalletMinimal,
  LuCalendarDays,
  LuUsers,
  LuCalendarCheck2,
  LuLayoutGrid,
  LuBriefcase,
  LuStore,
  LuStar,
} from "react-icons/lu";

export const SIDE_MENU_DATA = [
  { id: "01", label: "Dashboard", icon: LuLayoutDashboard, path: "/dashboard" },
  { section: "Wedding" },
  { id: "02", label: "My Projects", icon: LuCalendarDays, path: "/planning" },
  { id: "03", label: "Guests", icon: LuUsers, path: "/guests" },
  { id: "04", label: "Schedule", icon: LuCalendarCheck2, path: "/schedule" },
  { id: "05", label: "Seating", icon: LuLayoutGrid, path: "/seating" },
  { section: "Finance" },
  { id: "06", label: "Income", icon: LuWalletMinimal, path: "/income" },
  { id: "07", label: "Expense", icon: LuHandCoins, path: "/expense" },
  { section: "Discover" },
  { id: "08", label: "Vendors", icon: LuStore, path: "/vendors" },
];

export const VENDOR_MENU_DATA = [
  { id: "v01", label: "Dashboard", icon: LuLayoutDashboard, path: "/vendor-dashboard" },
  { section: "My Business" },
  { id: "v02", label: "My Profile", icon: LuBriefcase, path: "/vendor/profile" },
  { id: "v03", label: "My Services", icon: LuStar, path: "/vendor/services" },
];
