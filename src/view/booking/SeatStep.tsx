import { BusFront, ChevronLeft } from "lucide-react";
import { thaiDate } from "../../utils/date";
import { BookingDriver } from "./BookingDriver";
import { BookingSummary } from "./BookingSummary";
import { SeatMap } from "./SeatMap";
import type { BookingController } from "../../controller/pages/useBookingController";
import type { Van } from "../../types/domain";

export function SeatStep({
  flow,
  selectedVan,
}: {
  flow: BookingController;
  selectedVan: Van;
}) {
  const { date, setStep } = flow;
  return (
    <div className="booking-layout">
      <div className="card-panel">
        <button className="back-link" onClick={() => setStep(1)}>
          <ChevronLeft size={16} /> เปลี่ยนเที่ยวรถ
        </button>
        <h3>เลือกที่นั่งของคุณ</h3>
        <div className="selected-trip">
          <div className="mini-icon">
            <BusFront size={20} />
          </div>
          <div>
            <strong>{selectedVan.origin} → {selectedVan.destination}</strong>
            <small>
              {thaiDate(date)} · {selectedVan.departureTime} น. ·{" "}
              {selectedVan.plateNo}
            </small>
          </div>
          <span>{selectedVan.price.toLocaleString()} บาท</span>
        </div>
        <BookingDriver selectedVan={selectedVan} />
        <SeatMap flow={flow} selectedVan={selectedVan} />
      </div>
      <BookingSummary flow={flow} selectedVan={selectedVan} />
    </div>
  );
}
