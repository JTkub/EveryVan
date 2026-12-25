import { ArrowRight } from "lucide-react";
import { canTravelBetween } from "../../utils/journey";
import type { BookingController } from "../../controller/pages/useBookingController";
import type { Van } from "../../types/domain";

export function BookingSummary({
  flow,
  selectedVan,
}: {
  flow: BookingController;
  selectedVan: Van;
}) {
  const {
    boardingPoints,
    seat,
    point,
    setPoint,
    dropOffPoint,
    setDropOffPoint,
    date,
    setStep,
    boardingOptions,
    dropOffOptions,
  } = flow;
  return (
    <aside className="booking-summary card-panel">
      <span className="summary-label">สรุปการจอง</span>
      <h3>{selectedVan.origin} → {selectedVan.destination}</h3>
      <div className="summary-row">
        <span>เที่ยวรถ</span>
        <strong>{selectedVan.departureTime} น.</strong>
      </div>
      <div className="summary-row">
        <span>ที่นั่ง</span>
        <strong>{seat ? `หมายเลข ${seat}` : "ยังไม่ได้เลือก"}</strong>
      </div>
      <div className="field">
        <label>จุดขึ้นรถ</label>
        <select value={point} onChange={(e) => setPoint(e.target.value)}>
          {boardingOptions.map((p) => (
            <option key={p}>{p}</option>
          ))}
        </select>
        <small className="field-hint">{selectedVan.status === "Waiting" ? "เลือกขึ้นได้ที่ต้นทางหรือจุดรับ–ส่งระหว่างทาง" : "รถกำลังเดินทาง: เลือกขึ้นที่จุดปัจจุบันหรือจุดที่รถยังไม่ผ่าน"}</small>
      </div>
      <div className="field">
        <label>จุดลงรถ</label>
        <select value={dropOffPoint} onChange={(e) => setDropOffPoint(e.target.value)}>
          {dropOffOptions.map((stop) => <option key={stop}>{stop}</option>)}
        </select>
      </div>
      <div className="field">
        <label>วันที่เดินทาง</label>
        <input
          type="date"
          value={date}
          disabled
        />
      </div>
      <div className="total-row">
        <span>ยอดชำระ</span>
        <strong>{selectedVan.price.toLocaleString()} บาท</strong>
      </div>
      <button
        className="btn primary full"
        disabled={!seat || !point || !dropOffPoint || !canTravelBetween(selectedVan, boardingPoints, point, dropOffPoint)}
        onClick={() => setStep(3)}
      >
        ไปต่อ <ArrowRight size={16} />
      </button>
    </aside>
  );
}
