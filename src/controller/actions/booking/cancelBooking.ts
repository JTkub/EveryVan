import { api } from "../../../services/api";
import type { VanStore } from "../../store/VanStore";

export const cancelBookingAction =
  ({ refreshDatabase, addNotification }: VanStore) =>
  async (bookingId: string) => {
    await api.bookings.cancel(bookingId);
    await refreshDatabase();
    addNotification(`ยกเลิกการจองตั๋ว ${bookingId} สำเร็จ`, "payment_status");
  };
