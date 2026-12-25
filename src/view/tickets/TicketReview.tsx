import type { TicketsController } from "../../controller/pages/useTicketsController";
import type { Booking, Driver } from "../../types/domain";

export function TicketReview({
  tickets,
  b,
  driver,
}: {
  tickets: TicketsController;
  b: Booking;
  driver: Driver;
}) {
  const {
    reviewing,
    setReviewing,
    rating,
    setRating,
    reviewComment,
    setReviewComment,
    setReviewMessage,
    setReviewError,
    setReviewedBooking,
    reviewBusy,
    submitReview,
  } = tickets;
  return (
    <div className="ticket-review">
      {reviewing === b.id ? (
        <>
          <div className="field review-rating">
            <label>คะแนนคนขับ</label>
            <select
              value={rating}
              onChange={(event) =>
                setRating(Number(event.target.value))
              }
            >
              <option value={5}>5 — ดีเยี่ยม</option>
              <option value={4}>4 — ดีมาก</option>
              <option value={3}>3 — ปานกลาง</option>
              <option value={2}>2 — ควรปรับปรุง</option>
              <option value={1}>1 — ไม่พอใจ</option>
            </select>
          </div>
          <div className="field">
            <label>ความคิดเห็น</label>
            <textarea
              value={reviewComment}
              onChange={(event) =>
                setReviewComment(event.target.value)
              }
              placeholder="เล่าประสบการณ์การเดินทางของคุณ"
            />
          </div>
          <div className="review-actions">
            <button
              className="btn outline small"
              onClick={() => setReviewing("")}
            >
              ยกเลิก
            </button>
            <button
              className="btn primary small"
              disabled={!reviewComment.trim() || reviewBusy}
              onClick={() => void submitReview(b, driver)}
            >
              {reviewBusy ? "กำลังส่ง..." : "ส่งรีวิว"}
            </button>
          </div>
        </>
      ) : (
        <button
          className="btn outline small"
          onClick={() => {
            setReviewing(b.id);
            setReviewMessage("");
            setReviewError("");
            setReviewedBooking("");
          }}
        >
          ให้คะแนนคนขับ
        </button>
      )}
    </div>
  );
}
