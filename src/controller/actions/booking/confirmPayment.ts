import { api } from "../../../services/api";
import type { VanStore } from "../../store/VanStore";

export const confirmPaymentAction =
  ({ bookings, vans, refreshDatabase, addNotification }: VanStore) =>
  async (bookingId: string) => {
    await api.bookings.pay(bookingId);
    await refreshDatabase();

    const b = bookings.find((item) => item.id === bookingId);
    const van = vans.find((v) => v.id === b?.vanId);
    addNotification(
      `ยืนยันการจ่ายเงินของตั๋ว ${bookingId} ปลายทาง ${van?.destination || ""} เรียบร้อย`,
      "payment_status",
    );
  };
