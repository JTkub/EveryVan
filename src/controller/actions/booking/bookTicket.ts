import { api } from "../../../services/api";
import type { VanStore } from "../../store/VanStore";

export const bookTicketAction =
  ({ currentUser, refreshDatabase }: VanStore) =>
  async (
    vanId: string,
    seatNo: number,
    boardingPoint: string,
    dropOffPoint: string,
    date: string,
  ) => {
    if (!currentUser) throw new Error("กรุณาเข้าสู่ระบบก่อนทำการจอง");
    const newBooking = await api.bookings.create(
      vanId,
      seatNo,
      boardingPoint,
      dropOffPoint,
      date,
    );
    await refreshDatabase();

    return newBooking;
  };
