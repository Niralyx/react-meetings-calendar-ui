import { useMobileMenu } from "../../hooks/useMobileMenu";
import { Sidebar } from "./Sidebar/Sidebar";

export function MobileNavigation() {
  const { isOpen, closeMobileMenu } = useMobileMenu();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-40 flex lg:hidden" role="dialog" aria-modal="true">
      <div
        className="fixed inset-0 bg-black/25"
        onClick={closeMobileMenu}
        aria-hidden="true"
      />
      <div className="relative z-10 h-full">
        <Sidebar forceExpanded onCloseMobile={closeMobileMenu} />
      </div>
    </div>
  );
}
