import { api } from "../../../services/api";
import type { VanStore } from "../../store/VanStore";

export const updateDepartureTimeAction =
  ({ vans, refreshDatabase, addNotification }: VanStore) =>
  async (vanId: string, newTime: string) => {
    await api.vans.updateDepartureTime(vanId, newTime);
    await refreshDatabase();

    const van = vans.find((v) => v.id === vanId);
    if (van) {
      addNotification(
        `[ปรับเปลี่ยนตารางเวลา] รถตู้ทะเบียน ${van.plateNo} ปลายทาง ${van.destination} เลื่อนเวลาเดินทางเป็น ${newTime} น.`,
        "schedule_change",
      );
    }
  };
