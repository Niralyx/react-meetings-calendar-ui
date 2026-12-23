import { ChevronDown, Menu, PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { useMobileMenu } from "../../../hooks/useMobileMenu";
import { useSidebar } from "../../../hooks/useSidebar";
import { useUIContext } from "../../../hooks/useUIContext";
import { getRouteMeta } from "../../../routes/route.config";
import { SearchInput } from "../../common";
import { Breadcrumbs } from "./Breadcrumbs";
import { QuickChatModal } from "./QuickChatModal";
import { UserMenu } from "./UserMenu";

export function QuickChatSparkIcon({ className = "h-3.5 w-3.5 shrink-0" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={className} aria-hidden="true">
      <circle cx="8" cy="3.5" r="2" fill="#f43f5e" />
      <circle cx="11.9" cy="5.8" r="2" fill="#f59e0b" />
      <circle cx="11.9" cy="10.2" r="2" fill="#10b981" />
      <circle cx="8" cy="12.5" r="2" fill="#3b82f6" />
      <circle cx="4.1" cy="10.2" r="2" fill="#8b5cf6" />
      <circle cx="4.1" cy="5.8" r="2" fill="#ec4899" />
    </svg>
  );
}

export function Navbar() {
  const { pathname } = useLocation();
  const routeMeta = getRouteMeta(pathname);
  const { isCollapsed, toggleSidebar } = useSidebar();
  const { openMobileMenu } = useMobileMenu();
  const { appSearchQuery, setAppSearchQuery, quickChatOpen, setQuickChatOpen } =
    useUIContext();
  const [chatMenuOpen, setChatMenuOpen] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "f") {
        event.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <>
      <header className="flex h-12 shrink-0 items-center justify-between gap-3 border-b border-border-subtle bg-white px-4">
        <div className="flex min-w-0 items-center gap-2">
          <button
            type="button"
            onClick={openMobileMenu}
            aria-label="Open navigation menu"
            className="rounded-md p-1.5 text-text-muted hover:bg-bg-subtle hover:text-text-primary lg:hidden"
          >
            <Menu className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={toggleSidebar}
            aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            title={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            className="hidden rounded-md p-1.5 text-text-muted hover:bg-bg-subtle hover:text-text-primary lg:inline-flex"
          >
            {isCollapsed ? (
              <PanelLeftOpen className="h-4 w-4" />
            ) : (
              <PanelLeftClose className="h-4 w-4" />
            )}
          </button>

          <Breadcrumbs items={routeMeta.breadcrumbs} icon={routeMeta.icon} />
        </div>

        <div className="hidden w-full max-w-[360px] md:block">
          <SearchInput
            inputRef={searchInputRef}
            value={appSearchQuery}
            onChange={setAppSearchQuery}
            placeholder={routeMeta.searchPlaceholder ?? "Search meetings"}
            shortcut="⌘ F"
            surface="subtle"
          />
        </div>

        <div className="relative flex shrink-0 items-center gap-3">
          <div className="flex h-[30px] items-center overflow-hidden rounded-md border border-border-default bg-white">
            <button
              type="button"
              onClick={() => setQuickChatOpen(true)}
              className="flex h-full items-center gap-1.5 px-2.5 text-[12.5px] font-medium text-text-primary hover:bg-bg-subtle"
            >
              <QuickChatSparkIcon />
              <span>Quick Chat</span>
            </button>
            <span className="h-4 w-px bg-border-default" />
            <button
              type="button"
              onClick={() => setChatMenuOpen((prev) => !prev)}
              aria-label="Quick chat options"
              className="flex h-full items-center px-1.5 text-text-muted hover:bg-bg-subtle hover:text-text-primary"
            >
              <ChevronDown className="h-3.5 w-3.5" />
            </button>
          </div>

          {chatMenuOpen ? (
            <div className="absolute top-10 right-16 z-30 w-52 rounded-md border border-border-default bg-white p-1.5 shadow-md">
              <button
                type="button"
                onClick={() => {
                  setChatMenuOpen(false);
                  setQuickChatOpen(true);
                }}
                className="block w-full rounded-md px-2.5 py-1.5 text-left text-[12.5px] text-text-primary hover:bg-bg-subtle"
              >
                Summarize upcoming meetings
              </button>
              <button
                type="button"
                onClick={() => {
                  setChatMenuOpen(false);
                  setQuickChatOpen(true);
                }}
                className="block w-full rounded-md px-2.5 py-1.5 text-left text-[12.5px] text-text-primary hover:bg-bg-subtle"
              >
                Prepare QBR agenda
              </button>
            </div>
          ) : null}

          <UserMenu />
        </div>
      </header>

      <QuickChatModal
        open={quickChatOpen}
        onClose={() => setQuickChatOpen(false)}
        contextBanner="Synced with Google Calendar, Zoom, and Microsoft Teams for Locally inc."
        suggestions={[
          "What is my next meeting today?",
          "Find open slots on Wednesday",
          "List Quantum Innovations calls",
        ]}
        generateReply={(q) =>
          `Calendar lookup for "${q}":\n• Today (Tue, Oct 27): Quarterly business review at 2:00 PM with Quantum Innovations\n• Tomorrow (Wed, Oct 28): Contract extension meeting at 10:20 AM & Support escalation at 3:00 PM\n• Click any empty grid slot or + New meeting to schedule.`
        }
      />
    </>
  );
}
