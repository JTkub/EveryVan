import { ArrowRight, CalendarDays, Check, Clock3, Grid2X2, MapPin } from "lucide-react";
import { thaiDate } from "../../utils/date";
import { statusClass, statusText } from "../../utils/status";
import { TicketDriver } from "./TicketDriver";
import { TicketQr } from "./TicketQr";
import { TicketReview } from "./TicketReview";
import type { TicketsController } from "../../controller/pages/useTicketsController";
import type { Booking } from "../../types/domain";

export function TicketCard({ tickets, b }: { tickets: TicketsController; b: Booking }) {
  const {
    vans,
    drivers,
    cancelBooking,
    reviewing,
    reviewMessage,
    reviewError,
    reviewedBooking,
  } = tickets;
  const van = vans.find((v) => v.id === b.vanId);
  const driver = drivers.find(
    (d) => d.id === (van?.driverId || b.driverId),
  );
  return (
    <article className="e-ticket">
      <div className="ticket-main">
        <div className="ticket-status">
          <span className={`status-pill ${statusClass(b.status)}`}>
            {statusText[b.status]}
          </span>
          <span>Booking #{b.id}</span>
        </div>
        <div className="ticket-route-large">
          <div>
            <small>ต้นทาง</small>
            <strong>{b.boardingPoint || van?.origin || b.origin || "ไม่ระบุ"}</strong>
          </div>
          <ArrowRight size={20} />
          <div>
            <small>ปลายทาง</small>
            <strong>{b.dropOffPoint || van?.destination || b.destination || "ไม่ระบุ"}</strong>
          </div>
        </div>
        <div className="ticket-details">
          <span>
            <CalendarDays size={15} /> {thaiDate(b.date)}
          </span>
          <span>
            <Clock3 size={15} /> {van?.departureTime || b.timeSlot}
          </span>
          <span>
            <Grid2X2 size={15} /> ที่นั่ง {b.seatNo}
          </span>
          <span>
            <MapPin size={15} /> ลงที่ {b.dropOffPoint || "ปลายทาง"}
          </span>
        </div>
        <TicketDriver b={b} van={van} driver={driver} />
        {b.status === "Pending Payment" && (
          <div className="ticket-actions">
            <button
              className="btn danger-outline"
              onClick={() => cancelBooking(b.id)}
            >
              ยกเลิกการจอง
            </button>
            <span>กรุณาชำระเงินภายใน 5 นาที</span>
          </div>
        )}
        {b.receiptNo && (
          <div className="ticket-actions">
            <span className="green-text">
              ชำระเงินสำเร็จ · ใบเสร็จ {b.receiptNo} ·{" "}
              {(b.amount || van?.price || 0).toLocaleString()} บาท
            </span>
          </div>
        )}
        {b.status === "Completed" && driver && (
          <TicketReview tickets={tickets} b={b} driver={driver} />
        )}
        {reviewMessage &&
          reviewedBooking === b.id &&
          b.status === "Completed" && (
          <div className="saved">
            <Check size={15} /> {reviewMessage}
          </div>
          )}
        {reviewError && reviewing === b.id && (
          <div className="alert error">{reviewError}</div>
        )}
      </div>
      <TicketQr b={b} />
    </article>
  );
}
