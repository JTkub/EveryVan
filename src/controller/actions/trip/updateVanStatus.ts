import { api } from "../../../services/api";
import type { Van } from "../../../types/domain";
import type { VanStore } from "../../store/VanStore";

export const updateVanStatusAction =
  ({ vans, refreshDatabase, addNotification }: VanStore) =>
  async (
    vanId: string,
    status: Van["status"],
    report?: string,
    incidentType: "breakdown" | "accident" = "breakdown",
  ) => {
    if (status === "Accident" && report) {
      await api.vans.reportIncident(vanId, report, incidentType);
    } else {
      await api.vans.updateStatus(vanId, status, report);
    }
    await refreshDatabase();

    const van = vans.find((v) => v.id === vanId);
    if (!van) return;
    if (status === "Accident") {
      addNotification(
        `[แจ้งด่วน] รถตู้ทะเบียน ${van.plateNo} ${
          incidentType === "accident" ? "เกิดอุบัติเหตุ" : "เกิดเหตุขัดข้อง"
        }: ${report}`,
        "accident",
      );
    } else {
      addNotification(
        `รถตู้ทะเบียน ${van.plateNo} อัปเดตสถานะเป็น: ${status}`,
        "schedule_change",
      );
    }
  };
