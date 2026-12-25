import { useContext } from "react";
import { VanContext } from "./VanContext";

export const useVan = () => {
  const context = useContext(VanContext);
  if (context === undefined) {
    throw new Error("useVan must be used within a VanProvider");
  }
  return context;
};
