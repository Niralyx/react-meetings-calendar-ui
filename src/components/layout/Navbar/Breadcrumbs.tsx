import { Link } from "react-router-dom";
import type { BreadcrumbItem } from "../../../types/common.types";
import { NAV_ICON_MAP } from "../Sidebar/sidebar.config";
import type { NavIconName } from "../../../types/navigation.types";

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  icon?: NavIconName;
}

export function Breadcrumbs({ items, icon = "Video" }: BreadcrumbsProps) {
  const Icon = NAV_ICON_MAP[icon];

  return (
    <nav aria-label="Breadcrumb" className="flex min-w-0 items-center gap-2">
      <Icon className="h-[15px] w-[15px] shrink-0 text-text-muted stroke-[1.5]" />
      <ol className="flex min-w-0 items-center gap-1.5 text-[13px]">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={item.label} className="flex min-w-0 items-center gap-1.5">
              {index > 0 ? (
                <span className="text-text-placeholder">/</span>
              ) : null}
              {item.path && !isLast ? (
                <Link
                  to={item.path}
                  className="truncate font-normal text-text-muted hover:text-text-primary"
                >
                  {item.label}
                </Link>
              ) : (
                <span className="truncate font-medium text-text-primary">
                  {item.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
