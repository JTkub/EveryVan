import { EmptyState } from "../shared/EmptyState";
import { TripCard } from "../shared/TripCard";
import { TripFilters } from "./TripFilters";
import type { BookingController } from "../../controller/pages/useBookingController";

export function TripSearchStep({ flow }: { flow: BookingController }) {
  const { availableVans, chooseVan } = flow;
  return (
    <>
      <TripFilters flow={flow} />
      <div className="section-head">
        <div>
          <h3>เที่ยวรถทั้งหมด</h3>
          <p className="muted">
            พบ {availableVans.length} เที่ยวรถที่รองรับเส้นทางที่เลือก
          </p>
        </div>
      </div>
      <div className="trip-grid">
        {availableVans.map((v) => (
          <TripCard key={v.id} van={v} onBook={chooseVan} />
        ))}
        {availableVans.length === 0 && (
          <EmptyState text="ไม่พบเที่ยวรถตามวันหรือปลายทางที่เลือก" />
        )}
      </div>
    </>
  );
}
