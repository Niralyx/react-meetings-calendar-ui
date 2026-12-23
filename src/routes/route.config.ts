import type { BreadcrumbItem } from "../types/common.types";
import type { NavIconName } from "../types/navigation.types";

export interface RouteMeta {
  title: string;
  icon: NavIconName;
  breadcrumbs: BreadcrumbItem[];
  searchPlaceholder?: string;
}

const ROUTE_META_MAP: Record<string, RouteMeta> = {
  "/meetings": {
    title: "Meetings",
    icon: "Video",
    breadcrumbs: [{ label: "Meetings" }],
    searchPlaceholder: "Search meetings",
  },
  "/agents": {
    title: "Agents",
    icon: "Sparkles",
    breadcrumbs: [{ label: "Agents" }],
    searchPlaceholder: "Search agents",
  },
  "/dashboard": {
    title: "Dashboard",
    icon: "Monitor",
    breadcrumbs: [{ label: "Dashboard" }],
    searchPlaceholder: "Search dashboard",
  },
  "/inbox": {
    title: "Inbox",
    icon: "Inbox",
    breadcrumbs: [{ label: "Inbox" }],
    searchPlaceholder: "Search inbox",
  },
  "/messages": {
    title: "Messages",
    icon: "MessageSquare",
    breadcrumbs: [{ label: "Messages" }],
    searchPlaceholder: "Search messages",
  },
  "/emails": {
    title: "Emails",
    icon: "Mail",
    breadcrumbs: [{ label: "Your Space" }, { label: "Emails" }],
    searchPlaceholder: "Search emails",
  },
  "/tasks": {
    title: "Tasks",
    icon: "CheckSquare",
    breadcrumbs: [{ label: "Your Space" }, { label: "Tasks" }],
    searchPlaceholder: "Search tasks",
  },
  "/notes": {
    title: "Notes",
    icon: "StickyNote",
    breadcrumbs: [{ label: "Your Space" }, { label: "Notes" }],
    searchPlaceholder: "Search notes",
  },
  "/whiteboards": {
    title: "Whiteboards",
    icon: "Presentation",
    breadcrumbs: [{ label: "Your Space" }, { label: "Whiteboards" }],
    searchPlaceholder: "Search whiteboards",
  },
  "/leads": {
    title: "Leads",
    icon: "UserPlus",
    breadcrumbs: [{ label: "Company" }, { label: "Leads" }],
    searchPlaceholder: "Search leads",
  },
  "/customers": {
    title: "Customers",
    icon: "Users",
    breadcrumbs: [{ label: "Company" }, { label: "Customers" }],
    searchPlaceholder: "Search customers",
  },
  "/quotes": {
    title: "Quotes",
    icon: "FileText",
    breadcrumbs: [{ label: "Company" }, { label: "Quotes" }],
    searchPlaceholder: "Search quotes",
  },
  "/contracts": {
    title: "Contracts",
    icon: "FileCheck2",
    breadcrumbs: [{ label: "Company" }, { label: "Contracts" }],
    searchPlaceholder: "Search contracts",
  },
  "/products": {
    title: "Products",
    icon: "Package",
    breadcrumbs: [{ label: "Company" }, { label: "Products" }],
    searchPlaceholder: "Search products",
  },
  "/network": {
    title: "Network",
    icon: "GitFork",
    breadcrumbs: [{ label: "Company" }, { label: "Network" }],
    searchPlaceholder: "Search partners",
  },
  "/helpdesk": {
    title: "Helpdesk",
    icon: "LifeBuoy",
    breadcrumbs: [{ label: "Company" }, { label: "Helpdesk" }],
    searchPlaceholder: "Search tickets",
  },
  "/documents": {
    title: "Documents",
    icon: "FileSpreadsheet",
    breadcrumbs: [{ label: "Company" }, { label: "Documents" }],
    searchPlaceholder: "Search documents",
  },
  "/workflows": {
    title: "Workflows",
    icon: "Workflow",
    breadcrumbs: [{ label: "Company" }, { label: "Workflows" }],
    searchPlaceholder: "Search workflows",
  },
  "/finance/invoices": {
    title: "Invoices",
    icon: "Receipt",
    breadcrumbs: [
      { label: "Finance", path: "/finance/invoices" },
      { label: "Invoices" },
    ],
    searchPlaceholder: "Search invoices",
  },
  "/finance/balances": {
    title: "Balances",
    icon: "Wallet",
    breadcrumbs: [
      { label: "Finance", path: "/finance/invoices" },
      { label: "Balances" },
    ],
    searchPlaceholder: "Search balances",
  },
  "/finance/transactions": {
    title: "Transactions",
    icon: "ArrowLeftRight",
    breadcrumbs: [
      { label: "Finance", path: "/finance/invoices" },
      { label: "Transactions" },
    ],
    searchPlaceholder: "Search transactions",
  },
  "/app-library": {
    title: "App Library",
    icon: "LayoutGrid",
    breadcrumbs: [{ label: "App Library" }],
    searchPlaceholder: "Search apps",
  },
  "/themes": {
    title: "Themes",
    icon: "Palette",
    breadcrumbs: [{ label: "Themes" }],
    searchPlaceholder: "Search themes",
  },
  "/settings": {
    title: "Settings",
    icon: "Settings",
    breadcrumbs: [{ label: "Settings" }],
    searchPlaceholder: "Search settings",
  },
  "/more": {
    title: "More",
    icon: "CircleEllipsis",
    breadcrumbs: [{ label: "More" }],
    searchPlaceholder: "Search utilities",
  },
};

export function getRouteMeta(pathname: string): RouteMeta {
  return (
    ROUTE_META_MAP[pathname] ?? {
      title: "Meetings",
      icon: "Video",
      breadcrumbs: [{ label: "Meetings" }],
      searchPlaceholder: "Search meetings",
    }
  );
}
