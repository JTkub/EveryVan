import { api } from "../../../services/api";
import type { VanStore } from "../../store/VanStore";

export const updateCurrentStopAction =
  ({ refreshDatabase, addNotification }: VanStore) =>
  async (vanId: string, currentStop: string) => {
    await api.vans.updateLocation(vanId, currentStop);
    await refreshDatabase();
    addNotification(`รถอัปเดตจุดล่าสุด: ${currentStop}`, "schedule_change");
  };
