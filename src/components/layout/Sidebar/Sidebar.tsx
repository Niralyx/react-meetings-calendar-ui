import { ChevronsUpDown, Search, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useSidebar } from "../../../hooks/useSidebar";
import { cn } from "../../../utils/helpers";
import { SearchInput } from "../../common";
import { SidebarFooter } from "./SidebarFooter";
import { SidebarGroup } from "./SidebarGroup";
import { NAVIGATION_CONFIG } from "./sidebar.config";

interface SidebarProps {
  forceExpanded?: boolean;
  onCloseMobile?: () => void;
}

export function Sidebar({ forceExpanded = false, onCloseMobile }: SidebarProps) {
  const {
    isCollapsed,
    setSidebarCollapsed,
    sidebarSearchQuery,
    setSidebarSearchQuery,
  } = useSidebar();
  const [workspaceMenuOpen, setWorkspaceMenuOpen] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const collapsed = forceExpanded ? false : isCollapsed;

  const scrollableGroups = NAVIGATION_CONFIG.groups.filter(
    (group) => !group.pinnedBottom,
  );
  const pinnedGroups = NAVIGATION_CONFIG.groups.filter(
    (group) => group.pinnedBottom,
  );

  const focusSidebarSearch = () => {
    if (collapsed) {
      setSidebarCollapsed(false);
      window.setTimeout(() => {
        searchInputRef.current?.focus();
      }, 60);
      return;
    }
    searchInputRef.current?.focus();
  };

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        if (collapsed) {
          setSidebarCollapsed(false);
          window.setTimeout(() => {
            searchInputRef.current?.focus();
          }, 60);
        } else {
          searchInputRef.current?.focus();
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [collapsed, setSidebarCollapsed]);

  return (
    <aside
      aria-label="Primary sidebar"
      className={cn(
        "flex h-full flex-col overflow-hidden bg-bg-sidebar py-1.5 transition-[width] duration-200 ease-in-out select-none sm:py-2",
        collapsed ? "w-[58px]" : "w-[212px]",
      )}
    >
      <div
        className={cn(
          "relative flex h-11 shrink-0 items-center px-2.5",
          collapsed ? "justify-center" : "justify-between",
        )}
      >
        <button
          type="button"
          onClick={() => {
            if (collapsed) {
              setSidebarCollapsed(false);
              return;
            }
            setWorkspaceMenuOpen((prev) => !prev);
          }}
          title={collapsed ? NAVIGATION_CONFIG.workspace.name : undefined}
          className={cn(
            "flex min-w-0 items-center gap-2 rounded-md py-1 text-left hover:bg-bg-active/60",
            collapsed ? "justify-center px-1.5" : "w-full justify-between px-1.5",
          )}
        >
          <span className="flex min-w-0 items-center gap-2">
            <span
              aria-hidden="true"
              className="h-[18px] w-[18px] shrink-0 rounded-full bg-[radial-gradient(circle_at_30%_30%,#fde68a,#f9a8d4_55%,#c4b5fd)] ring-1 ring-black/5"
            />
            {!collapsed ? (
              <span className="truncate text-[13px] font-medium text-text-primary">
                {NAVIGATION_CONFIG.workspace.name}
              </span>
            ) : null}
          </span>
          {!collapsed ? (
            <ChevronsUpDown className="h-3.5 w-3.5 shrink-0 text-text-placeholder" />
          ) : null}
        </button>

        {onCloseMobile ? (
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close navigation menu"
            className="ml-1 rounded-md p-1 text-text-muted hover:bg-bg-active/60 hover:text-text-primary"
          >
            <X className="h-4 w-4" />
          </button>
        ) : null}

        {workspaceMenuOpen && !collapsed ? (
          <div className="absolute top-11 left-3 z-30 w-52 rounded-md border border-border-default bg-white p-1.5 shadow-md">
            <div className="px-2.5 py-1.5 text-[11.5px] font-medium text-text-muted">
              Workspace
            </div>
            <button
              type="button"
              onClick={() => setWorkspaceMenuOpen(false)}
              className="flex w-full items-center justify-between rounded-md bg-bg-subtle px-2.5 py-1.5 text-[13px] font-medium text-text-primary"
            >
              <span>{NAVIGATION_CONFIG.workspace.name}</span>
              <span className="text-[11px] text-text-muted">
                {NAVIGATION_CONFIG.workspace.plan}
              </span>
            </button>
            <Link
              to="/settings"
              onClick={() => setWorkspaceMenuOpen(false)}
              className="mt-1 block rounded-md px-2.5 py-1.5 text-[13px] text-text-secondary hover:bg-bg-subtle hover:text-text-primary"
            >
              Workspace settings
            </Link>
          </div>
        ) : null}
      </div>

      {!collapsed ? (
        <div className="px-2.5 pb-2">
          <SearchInput
            inputRef={searchInputRef}
            value={sidebarSearchQuery}
            onChange={setSidebarSearchQuery}
            placeholder="Search"
            shortcut="⌘ K"
            className="h-7"
          />
        </div>
      ) : (
        <div className="flex justify-center px-2 pb-2">
          <button
            type="button"
            onClick={focusSidebarSearch}
            aria-label="Search navigation"
            title="Search (⌘ K)"
            className="flex h-8 w-9 items-center justify-center rounded-md border border-border-default bg-white text-text-muted transition-colors hover:border-border-strong hover:text-text-primary"
          >
            <Search className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

      <div className="relative min-h-0 flex-1">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-10 h-2.5 bg-gradient-to-b from-bg-sidebar to-transparent"
        />
        <nav
          className={cn(
            "no-scrollbar h-full overflow-y-auto px-2 py-0.5 pb-4",
            collapsed ? "space-y-1" : "space-y-1.5",
          )}
        >
          {scrollableGroups.map((group, index) => (
            <SidebarGroup
              key={group.id}
              group={group}
              collapsed={collapsed}
              searchQuery={sidebarSearchQuery}
              showCollapsedDivider={index > 0}
            />
          ))}
        </nav>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-5 bg-gradient-to-t from-bg-sidebar to-transparent"
        />
      </div>

      {pinnedGroups.length > 0 ? (
        <div className="shrink-0 px-2 pt-0.5 pb-1">
          {pinnedGroups.map((group) => (
            <SidebarGroup
              key={group.id}
              group={group}
              collapsed={collapsed}
              searchQuery={sidebarSearchQuery}
            />
          ))}
        </div>
      ) : null}

      <SidebarFooter collapsed={collapsed} />
    </aside>
  );
}
