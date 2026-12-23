import { ChevronDown, ChevronRight } from "lucide-react";
import { useState } from "react";
import type { NavGroupConfig } from "../../../types/navigation.types";
import { cn } from "../../../utils/helpers";
import { SidebarItem } from "./SidebarItem";

interface SidebarGroupProps {
  group: NavGroupConfig;
  collapsed: boolean;
  searchQuery: string;
  showCollapsedDivider?: boolean;
}

export function SidebarGroup({
  group,
  collapsed,
  searchQuery,
  showCollapsedDivider = false,
}: SidebarGroupProps) {
  const [expanded, setExpanded] = useState(group.defaultExpanded ?? true);

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const visibleItems = normalizedQuery
    ? group.items.filter((item) =>
        item.label.toLowerCase().includes(normalizedQuery),
      )
    : group.items;

  if (visibleItems.length === 0) {
    return null;
  }

  const isGroupOpen = collapsed || normalizedQuery ? true : expanded;

  return (
    <div>
      {collapsed && showCollapsedDivider ? (
        <div className="mx-2 my-1.5 border-t border-border-subtle" />
      ) : null}

      {group.label && !collapsed ? (
        <div className="px-2 pt-2 pb-1">
          {group.collapsible ? (
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              aria-expanded={isGroupOpen}
              className="flex items-center gap-1 text-[11.5px] font-[450] text-text-muted hover:text-text-primary"
            >
              <span>{group.label}</span>
              {isGroupOpen ? (
                <ChevronDown className="h-3 w-3" />
              ) : (
                <ChevronRight className="h-3 w-3" />
              )}
            </button>
          ) : (
            <span className="text-[11.5px] font-[450] text-text-muted">
              {group.label}
            </span>
          )}
        </div>
      ) : null}

      {isGroupOpen ? (
        <div className={cn("flex flex-col", collapsed ? "gap-1" : "gap-0.5")}>
          {visibleItems.map((item) => (
            <SidebarItem key={item.id} item={item} collapsed={collapsed} />
          ))}
        </div>
      ) : null}
    </div>
  );
}
