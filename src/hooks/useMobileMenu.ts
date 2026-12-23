import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useUIContext } from "./useUIContext";

export function useMobileMenu() {
  const {
    mobileMenuOpen,
    openMobileMenu,
    closeMobileMenu,
    toggleMobileMenu,
  } = useUIContext();
  const { pathname } = useLocation();

  useEffect(() => {
    closeMobileMenu();
  }, [pathname, closeMobileMenu]);

  return {
    isOpen: mobileMenuOpen,
    openMobileMenu,
    closeMobileMenu,
    toggleMobileMenu,
  };
}
