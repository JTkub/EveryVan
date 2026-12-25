import { api } from "../../../services/api";
import type { VanStore } from "../../store/VanStore";

export const addReviewAction =
  ({ currentUser, refreshDatabase, addNotification }: VanStore) =>
  async (
    driverId: string,
    bookingId: string,
    rating: number,
    comment: string,
  ) => {
    if (!currentUser) return;
    await api.drivers.submitReview(
      driverId,
      bookingId,
      rating,
      comment,
    );
    await refreshDatabase();
    addNotification("ส่งข้อมูลรีวิวและให้คะแนนเสร็จสิ้น", "payment_status");
  };
