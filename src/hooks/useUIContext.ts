import { useContext } from "react";
import { UIContext, type UIContextValue } from "../contexts/ui-context";

export function useUIContext(): UIContextValue {
  const context = useContext(UIContext);
  if (!context) {
    throw new Error("useUIContext must be used within a UIProvider");
  }
  return context;
}
