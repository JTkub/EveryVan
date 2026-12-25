import { api } from "../../../services/api";
import type { VanStore } from "../../store/VanStore";

export const alightPassengerAction =
  ({ bookings, refreshDatabase, addNotification }: VanStore) =>
  async (bookingId: string): Promise<boolean> => {
    try {
      await api.bookings.alight(bookingId);
      await refreshDatabase();
      const b = bookings.find((item) => item.id === bookingId);
      if (b) {
        addNotification(
          `ผู้โดยสาร ${b.passengerName} ลงระหว่างทางแล้ว ที่นั่ง ${b.seatNo} ว่างแล้ว`,
          "schedule_change",
        );
      }
      return true;
    } catch (err) {
      console.error(err);
      return false;
    }
  };
