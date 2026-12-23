export type NavIconName =
  | "Sparkles"
  | "Monitor"
  | "Inbox"
  | "MessageSquare"
  | "Mail"
  | "Video"
  | "CheckSquare"
  | "StickyNote"
  | "Presentation"
  | "UserPlus"
  | "Users"
  | "FileText"
  | "FileCheck2"
  | "Package"
  | "GitFork"
  | "LifeBuoy"
  | "FileSpreadsheet"
  | "Workflow"
  | "Receipt"
  | "Wallet"
  | "ArrowLeftRight"
  | "LayoutGrid"
  | "Palette"
  | "Settings"
  | "CircleEllipsis";

export interface NavItemConfig {
  id: string;
  label: string;
  path: string;
  icon: NavIconName;
  badgeCount?: number;
  shortcut?: string;
}

export interface NavGroupConfig {
  id: string;
  label?: string;
  collapsible?: boolean;
  defaultExpanded?: boolean;
  pinnedBottom?: boolean;
  items: NavItemConfig[];
}

export interface WorkspaceProfile {
  name: string;
  plan: string;
}

export interface NavigationData {
  workspace: WorkspaceProfile;
  groups: NavGroupConfig[];
}
