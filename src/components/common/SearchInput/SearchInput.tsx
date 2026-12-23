import { Search, X } from "lucide-react";
import type { InputHTMLAttributes, RefObject } from "react";
import { cn } from "../../../utils/helpers";

interface SearchInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "onChange"> {
  value: string;
  onChange: (value: string) => void;
  shortcut?: string;
  inputRef?: RefObject<HTMLInputElement | null>;
  surface?: "white" | "subtle";
}

export function SearchInput({
  value,
  onChange,
  shortcut,
  inputRef,
  surface = "white",
  placeholder = "Search",
  className,
  ...props
}: SearchInputProps) {
  return (
    <div
      className={cn(
        "relative flex h-[30px] items-center rounded-md border border-border-default px-2.5 transition-colors focus-within:border-border-strong",
        surface === "subtle" ? "bg-[#f6f6f8]" : "bg-white",
        className,
      )}
    >
      <Search className="mr-2 h-3.5 w-3.5 shrink-0 text-text-placeholder" />
      <input
        ref={inputRef}
        type="text"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="w-full bg-transparent text-[12.5px] font-normal text-text-primary placeholder:text-text-placeholder focus:outline-none"
        {...props}
      />
      {value ? (
        <button
          type="button"
          onClick={() => onChange("")}
          aria-label="Clear search"
          className="ml-1 rounded p-0.5 text-text-muted hover:bg-bg-active hover:text-text-primary"
        >
          <X className="h-3 w-3" />
        </button>
      ) : shortcut ? (
        <kbd className="ml-2 shrink-0 rounded bg-bg-subtle px-1.5 py-0.5 font-sans text-[10.5px] font-medium leading-none text-text-placeholder">
          {shortcut}
        </kbd>
      ) : null}
    </div>
  );
}
