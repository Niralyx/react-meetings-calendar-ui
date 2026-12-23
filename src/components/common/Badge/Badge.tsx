import type { ReactNode } from "react";
import { cn } from "../../../utils/helpers";

export type BadgeVariant = "neutral" | "success" | "warning" | "danger" | "outline";

interface BadgeProps {
  children: ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

const BADGE_CLASSES: Record<BadgeVariant, string> = {
  neutral: "bg-bg-subtle text-text-secondary border-border-default",
  success: "bg-emerald-50 text-emerald-700 border-emerald-200",
  warning: "bg-amber-50 text-amber-700 border-amber-200",
  danger: "bg-rose-50 text-rose-700 border-rose-200",
  outline: "bg-white text-text-secondary border-border-default",
};

export function Badge({
  children,
  variant = "neutral",
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2 py-0.5 text-[11px] font-normal leading-tight",
        BADGE_CLASSES[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}
