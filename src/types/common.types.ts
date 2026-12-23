export type SizeVariant = "sm" | "md" | "lg";

export interface BreadcrumbItem {
  label: string;
  path?: string;
}

export interface SelectOption {
  label: string;
  value: string;
}

export interface TabOption<T extends string = string> {
  id: T;
  label: string;
  count?: number;
}
