import { useVanStore } from "../../controller/store/useVanStore";
import { VanContext } from "./VanContext";
import type { ReactNode } from "react";

/** ส่งข้อมูลและ action จาก useVanStore ให้ทุกหน้าผ่าน useVan() */
export function VanProvider({ children }: { children: ReactNode }) {
  const store = useVanStore();
  return <VanContext.Provider value={store}>{children}</VanContext.Provider>;
}
