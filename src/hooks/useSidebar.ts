import { useUIContext } from "./useUIContext";

export function useSidebar() {
  const {
    sidebarCollapsed,
    toggleSidebar,
    setSidebarCollapsed,
    sidebarSearchQuery,
    setSidebarSearchQuery,
  } = useUIContext();

  return {
    isCollapsed: sidebarCollapsed,
    toggleSidebar,
    setSidebarCollapsed,
    sidebarSearchQuery,
    setSidebarSearchQuery,
  };
}
