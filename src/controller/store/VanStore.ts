import { useVanState } from "./useVanState";
import type { VanContextType } from "../../context/VanContext";
import type { UserRole } from "../../types/domain";

export type VanState = ReturnType<typeof useVanState>;

/** สิ่งที่ action ทุกตัวหยิบใช้ได้: state ล่าสุด ตัว set และฟังก์ชันร่วม */
export type VanStore = VanState & {
  refreshDatabase: (role?: UserRole) => Promise<void>;
  addNotification: VanContextType["addNotification"];
};
