import { cn } from "../../../utils/helpers";

interface AvatarProps {
  name: string;
  initials?: string;
  colorClass?: string;
  size?: "xs" | "sm" | "md";
  className?: string;
}

const SIZE_CLASSES = {
  xs: "h-5 w-5 text-[9px]",
  sm: "h-6 w-6 text-[10px]",
  md: "h-8 w-8 text-[12px]",
};

export function Avatar({
  name,
  initials,
  colorClass = "bg-zinc-800 text-white",
  size = "sm",
  className,
}: AvatarProps) {
  const computedInitials =
    initials ??
    name
      .split(" ")
      .map((part) => part[0])
      .slice(0, 2)
      .join("")
      .toUpperCase();

  return (
    <span
      title={name}
      aria-label={name}
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-full font-semibold select-none",
        SIZE_CLASSES[size],
        colorClass,
        className,
      )}
    >
      {computedInitials}
    </span>
  );
}
