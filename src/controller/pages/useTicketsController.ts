import { useState } from "react";
import { useVan } from "../../context/VanContext";
import type { Booking, Driver } from "../../types/domain";

/** ตั๋วของผู้ใช้ปัจจุบัน และการให้คะแนนคนขับ */
export function useTicketsController() {
  const {
    currentUser,
    bookings,
    vans,
    drivers,
    cancelBooking,
    addReview,
  } = useVan();
  const [reviewing, setReviewing] = useState("");
  const [rating, setRating] = useState(5);
  const [reviewComment, setReviewComment] = useState("");
  const [reviewMessage, setReviewMessage] = useState("");
  const [reviewError, setReviewError] = useState("");
  const [reviewedBooking, setReviewedBooking] = useState("");
  const [reviewBusy, setReviewBusy] = useState(false);
  const mine = bookings.filter(
    (b) => b.passengerPhone === currentUser?.profile.phone,
  );
  const submitReview = async (b: Booking, driver?: Driver) => {
    if (!driver || !reviewComment.trim()) return;
    setReviewBusy(true);
    setReviewError("");
    try {
      await addReview(driver.id, b.id, rating, reviewComment.trim());
      setReviewMessage(`ส่งรีวิวให้คุณ${driver.name}เรียบร้อยแล้ว`);
      setReviewedBooking(b.id);
      setReviewing("");
      setReviewComment("");
      setRating(5);
    } catch (error) {
      setReviewError(
        error instanceof Error ? error.message : "ส่งรีวิวไม่สำเร็จ",
      );
    } finally {
      setReviewBusy(false);
    }
  };

  return {
    vans,
    drivers,
    cancelBooking,
    reviewing,
    setReviewing,
    rating,
    setRating,
    reviewComment,
    setReviewComment,
    reviewMessage,
    setReviewMessage,
    reviewError,
    setReviewError,
    reviewedBooking,
    setReviewedBooking,
    reviewBusy,
    mine,
    submitReview,
  };
}

export type TicketsController = ReturnType<typeof useTicketsController>;
