import { api } from "../../../services/api";
import type { VanStore } from "../../store/VanStore";

export const updateArrivalTimeAction =
  ({ vans, refreshDatabase, addNotification }: VanStore) =>
  async (vanId: string, newTime: string) => {
    await api.vans.updateArrivalTime(vanId, newTime);
    await refreshDatabase();
    const van = vans.find((v) => v.id === vanId);
    if (van)
      addNotification(
        `ปรับเวลาเข้าถึงปลายทางของรถ ${van.plateNo} เป็น ${newTime} น.`,
        "schedule_change",
      );
  };
