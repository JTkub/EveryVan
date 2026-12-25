import type { BookingController } from "../../controller/pages/useBookingController";
import type { Van } from "../../types/domain";

export function SeatMap({
  flow,
  selectedVan,
}: {
  flow: BookingController;
  selectedVan: Van;
}) {
  const { seat, setSeat, seats } = flow;
  return (
    <div className="van-seat-map">
      <div className="seat-front">
        ด้านหน้ารถ <span>คนขับ</span>
      </div>
      <div className="seat-grid">
        {seats.map((n) => (
          <button
            key={n}
            className={`seat-button ${selectedVan.pendingSeats?.includes(n) ? "pending" : selectedVan.occupiedSeats.includes(n) ? "occupied" : seat === n ? "selected" : ""}`}
            disabled={selectedVan.occupiedSeats.includes(n)}
            onClick={() => setSeat(n)}
            title={selectedVan.pendingSeats?.includes(n) ? "กำลังมีผู้โดยสารทำรายการจอง (หมดอายุภายใน 5 นาที)" : selectedVan.occupiedSeats.includes(n) ? "ที่นั่งนี้ถูกจองแล้ว" : "ที่นั่งว่าง"}
          >
            {String(n).padStart(2, "0")}
          </button>
        ))}
      </div>
      <div className="seat-legend">
        <span>
          <i className="available" />
          ว่าง
        </span>
        <span>
          <i className="selected-dot" />
          เลือกแล้ว
        </span>
        <span>
          <i className="occupied-dot" />
          ไม่ว่าง
        </span>
        <span>
          <i className="pending-dot" />
          กำลังจอง (5 นาที)
        </span>
      </div>
      <p className="seat-sync-note">สถานะที่นั่งอัปเดตอัตโนมัติทุก 5 วินาที</p>
    </div>
  );
}
