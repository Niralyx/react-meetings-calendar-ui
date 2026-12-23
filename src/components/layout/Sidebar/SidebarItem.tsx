import { NavLink } from "react-router-dom";
import type { NavItemConfig } from "../../../types/navigation.types";
import { cn } from "../../../utils/helpers";
import { NAV_ICON_MAP } from "./sidebar.config";

interface SidebarItemProps {
  item: NavItemConfig;
  collapsed: boolean;
}

function AgentsSparkIcon() {
  return (
    <svg
      viewBox="0 0 16 16"
      className="h-[15px] w-[15px] shrink-0"
      aria-hidden="true"
    >
      <circle cx="8" cy="3.5" r="2" fill="#f43f5e" />
      <circle cx="11.9" cy="5.8" r="2" fill="#f59e0b" />
      <circle cx="11.9" cy="10.2" r="2" fill="#10b981" />
      <circle cx="8" cy="12.5" r="2" fill="#3b82f6" />
      <circle cx="4.1" cy="10.2" r="2" fill="#8b5cf6" />
      <circle cx="4.1" cy="5.8" r="2" fill="#ec4899" />
    </svg>
  );
}

export function SidebarItem({ item, collapsed }: SidebarItemProps) {
  const Icon = NAV_ICON_MAP[item.icon];
  const tooltipLabel =
    typeof item.badgeCount === "number"
      ? `${item.label} (${item.badgeCount})`
      : item.label;

  return (
    <NavLink
      to={item.path}
      title={collapsed ? tooltipLabel : undefined}
      aria-label={collapsed ? tooltipLabel : undefined}
      className={({ isActive }) =>
        cn(
          "group flex items-center rounded-md text-[13px] transition-colors",
          collapsed
            ? "mx-auto h-9 w-10 justify-center"
            : "h-[27px] justify-between px-2",
          isActive
            ? "bg-bg-active font-medium text-text-primary"
            : "font-[450] text-text-secondary hover:bg-bg-active/60 hover:text-text-primary",
        )
      }
    >
      {({ isActive }) => (
        <>
          <span className="flex min-w-0 items-center gap-2">
            {item.id === "agents" ? (
              <AgentsSparkIcon />
            ) : (
              <Icon
                className={cn(
                  "h-[15px] w-[15px] shrink-0 stroke-[1.6]",
                  isActive
                    ? "text-text-primary"
                    : "text-text-muted group-hover:text-text-primary",
                )}
              />
            )}
            {!collapsed ? (
              <span className="truncate whitespace-nowrap leading-[1.35]">
                {item.label}
              </span>
            ) : null}
          </span>

          {!collapsed && typeof item.badgeCount === "number" ? (
            <span className="ml-2 shrink-0 rounded-full bg-bg-active/90 px-1.5 py-[2px] text-[11px] font-normal leading-none text-text-secondary">
              {item.badgeCount}
            </span>
          ) : null}

          {!collapsed && item.shortcut ? (
            <kbd className="ml-2 shrink-0 rounded bg-bg-active/90 px-1.5 py-[2px] font-sans text-[10px] font-normal leading-none text-text-muted">
              {item.shortcut}
            </kbd>
          ) : null}
        </>
      )}
    </NavLink>
  );
}
