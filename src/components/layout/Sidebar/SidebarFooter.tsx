import { MoreHorizontal } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { cn } from "../../../utils/helpers";
import { Avatar } from "../../common";

interface SidebarFooterProps {
  collapsed: boolean;
}

export function SidebarFooter({ collapsed }: SidebarFooterProps) {
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);

  return (
    <div className="relative shrink-0 border-t border-border-subtle px-3 py-2">
      <div
        className={cn(
          "flex items-center",
          collapsed ? "justify-center" : "justify-between",
        )}
      >
        <div className="flex min-w-0 items-center gap-2">
          <Avatar name="Jane Moore" size="sm" colorClass="bg-zinc-900 text-white" />
          {!collapsed ? (
            <span className="truncate text-[12.5px] font-medium text-text-primary">
              Jane Moore
            </span>
          ) : null}
        </div>
        {!collapsed ? (
          <button
            type="button"
            onClick={() => setProfileMenuOpen((prev) => !prev)}
            aria-label="User options"
            className="rounded-md p-1 text-text-muted hover:bg-bg-active/60 hover:text-text-primary"
          >
            <MoreHorizontal className="h-4 w-4" />
          </button>
        ) : null}
      </div>

      {profileMenuOpen && !collapsed ? (
        <div className="absolute right-3 bottom-12 z-30 w-48 rounded-md border border-border-default bg-white p-1.5 shadow-md">
          <div className="border-b border-border-subtle px-2.5 py-1.5">
            <p className="text-[12.5px] font-medium text-text-primary">Jane Moore</p>
            <p className="text-[11.5px] text-text-muted">jane@locally.inc</p>
          </div>
          <Link
            to="/meetings"
            onClick={() => setProfileMenuOpen(false)}
            className="mt-1 block rounded-md px-2.5 py-1.5 text-[12.5px] text-text-secondary hover:bg-bg-subtle hover:text-text-primary"
          >
            Meetings Calendar
          </Link>
          <Link
            to="/settings"
            onClick={() => setProfileMenuOpen(false)}
            className="block rounded-md px-2.5 py-1.5 text-[12.5px] text-text-secondary hover:bg-bg-subtle hover:text-text-primary"
          >
            Profile & Settings
          </Link>
        </div>
      ) : null}
    </div>
  );
}
