import { useCallback, useState, type ReactNode } from "react";
import { UIContext } from "./ui-context";

export function UIProvider({ children }: { children: ReactNode }) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [appSearchQuery, setAppSearchQuery] = useState("");
  const [sidebarSearchQuery, setSidebarSearchQuery] = useState("");
  const [quickChatOpen, setQuickChatOpen] = useState(false);

  const toggleSidebar = useCallback(() => {
    setSidebarCollapsed((prev) => !prev);
  }, []);

  const openMobileMenu = useCallback(() => {
    setMobileMenuOpen(true);
  }, []);

  const closeMobileMenu = useCallback(() => {
    setMobileMenuOpen(false);
  }, []);

  const toggleMobileMenu = useCallback(() => {
    setMobileMenuOpen((prev) => !prev);
  }, []);

  return (
    <UIContext.Provider
      value={{
        sidebarCollapsed,
        toggleSidebar,
        setSidebarCollapsed,
        mobileMenuOpen,
        openMobileMenu,
        closeMobileMenu,
        toggleMobileMenu,
        appSearchQuery,
        setAppSearchQuery,
        sidebarSearchQuery,
        setSidebarSearchQuery,
        quickChatOpen,
        setQuickChatOpen,
      }}
    >
      {children}
    </UIContext.Provider>
  );
}
