import type { ButtonHTMLAttributes, ReactNode } from "react";
import type { SizeVariant } from "../../../types/common.types";
import { cn } from "../../../utils/helpers";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "outline";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: SizeVariant;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-primary text-white border border-primary hover:bg-primary-hover",
  secondary:
    "bg-bg-subtle text-text-primary border border-transparent hover:bg-bg-active",
  outline:
    "bg-white text-text-primary border border-border-default hover:bg-bg-subtle hover:border-border-strong",
  ghost:
    "bg-transparent text-text-secondary border border-transparent hover:bg-bg-subtle hover:text-text-primary",
};

const SIZE_CLASSES: Record<SizeVariant, string> = {
  sm: "h-7 px-2.5 text-[12px] gap-1.5 rounded-md",
  md: "h-8 px-3 text-[13px] gap-1.5 rounded-md",
  lg: "h-9 px-4 text-[13.5px] gap-2 rounded-md",
};

export function Button({
  variant = "outline",
  size = "md",
  leftIcon,
  rightIcon,
  className,
  children,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        "inline-flex items-center justify-center font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:pointer-events-none disabled:opacity-50",
        VARIANT_CLASSES[variant],
        SIZE_CLASSES[size],
        className,
      )}
      {...props}
    >
      {leftIcon}
      {children}
      {rightIcon}
    </button>
  );
}
