import { createContext } from "react";

export interface UIContextValue {
  sidebarCollapsed: boolean;
  toggleSidebar: () => void;
  setSidebarCollapsed: (collapsed: boolean) => void;
  mobileMenuOpen: boolean;
  openMobileMenu: () => void;
  closeMobileMenu: () => void;
  toggleMobileMenu: () => void;
  appSearchQuery: string;
  setAppSearchQuery: (query: string) => void;
  sidebarSearchQuery: string;
  setSidebarSearchQuery: (query: string) => void;
  quickChatOpen: boolean;
  setQuickChatOpen: (open: boolean) => void;
}

export const UIContext = createContext<UIContextValue | undefined>(undefined);
