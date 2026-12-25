import { api } from "../../../services/api";
import type { VanStore } from "../../store/VanStore";

export const alightPassengersAtStopAction =
  ({ refreshDatabase, addNotification }: VanStore) =>
  async (vanId: string, stop: string) => {
    const result = await api.bookings.alightStop(vanId, stop);
    await refreshDatabase();
    addNotification(`ยืนยันส่งผู้โดยสารลงที่ ${stop} แล้ว ${result.count} คน`, "departure");
    return result.count;
  };
