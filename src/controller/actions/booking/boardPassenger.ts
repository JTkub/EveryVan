import { api } from "../../../services/api";
import type { VanStore } from "../../store/VanStore";

export const boardPassengerAction =
  ({ bookings, refreshDatabase, addNotification }: VanStore) =>
  async (bookingId: string): Promise<boolean> => {
    try {
      await api.bookings.board(bookingId);
      await refreshDatabase();
      const b = bookings.find((item) => item.id === bookingId);
      if (b) {
        addNotification(
          `ผู้โดยสาร ${b.passengerName} เช็คอินขึ้นรถเรียบร้อยแล้ว`,
          "departure",
        );
      }
      return true;
    } catch (err) {
      console.error(err);
      return false;
    }
  };
