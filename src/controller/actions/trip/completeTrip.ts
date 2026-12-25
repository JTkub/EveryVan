import { api } from "../../../services/api";
import type { VanStore } from "../../store/VanStore";

export const completeTripAction =
  ({ vans, refreshDatabase, addNotification }: VanStore) =>
  async (vanId: string) => {
    await api.vans.completeTrip(vanId);
    await refreshDatabase();
    const van = vans.find((v) => v.id === vanId);
    if (van) {
      addNotification(
        `รถตู้ทะเบียน ${van.plateNo} เสร็จสิ้นเส้นทางเดินรถและส่งผู้โดยสารปลายทางแล้ว`,
        "departure",
      );
    }
  };
