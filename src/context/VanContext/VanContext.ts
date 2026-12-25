import { createContext } from "react";
import type { VanContextType } from "./VanContextType";

export const VanContext = createContext<VanContextType | undefined>(undefined);
