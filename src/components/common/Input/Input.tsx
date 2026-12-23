import type { InputHTMLAttributes } from "react";
import { cn } from "../../../utils/helpers";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export function Input({
  label,
  error,
  id,
  className,
  ...props
}: InputProps) {
  return (
    <div className="flex flex-col gap-1.5">
      {label ? (
        <label
          htmlFor={id}
          className="text-[12.5px] font-medium text-text-primary"
        >
          {label}
        </label>
      ) : null}
      <input
        id={id}
        className={cn(
          "h-8 w-full rounded-md border border-border-default bg-white px-3 text-[13px] text-text-primary placeholder:text-text-placeholder focus:border-border-strong focus:outline-none",
          error && "border-rose-400",
          className,
        )}
        {...props}
      />
      {error ? (
        <p className="text-[11.5px] text-rose-600">{error}</p>
      ) : null}
    </div>
  );
}
