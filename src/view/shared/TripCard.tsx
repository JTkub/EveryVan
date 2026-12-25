import { ArrowRight, CalendarDays, UsersRound } from "lucide-react";
import { useVan } from "../../context/VanContext";
import { thaiDate } from "../../utils/date";
import { tripStops } from "../../utils/journey";
import { statusClass, statusText } from "../../utils/status";
import type { Van } from "../../types/domain";

export function TripCard({ van, onBook }: { van: Van; onBook: (van: Van) => void }) {
  const { drivers } = useVan();
  const free = van.capacity - van.occupiedSeats.length;
  const driver = drivers.find((item) => item.id === van.driverId);
  return (
    <article className="trip-card">
      <div className="trip-top">
        <span className="trip-type">{van.vanType || "Toyota Commuter"}</span>
        <span className={`status-pill ${statusClass(van.status)}`}>
          {statusText[van.status]}
        </span>
      </div>
      <div className="trip-route">
        <div>
          <small>ต้นทาง</small>
          <strong>{van.origin}</strong>
        </div>
        <div className="route-line">
          <span>{van.departureTime}</span>
          <i />
          <small>ประมาณ 2 ชม.</small>
        </div>
        <div className="route-destination">
          <small>ปลายทาง</small>
          <strong>{van.destination}</strong>
        </div>
      </div>
      <div className="trip-meta">
        <span>
          <CalendarDays size={15} /> {thaiDate(van.date)}
        </span>
        <span>
          <UsersRound size={15} /> เหลือ {free} ที่นั่ง
        </span>
        {!!van.pendingSeats?.length && (
          <span className="seat-pending-text">กำลังจอง {van.pendingSeats.length} ที่นั่ง</span>
        )}
        <strong>
          {van.price.toLocaleString()} <small>บาท</small>
        </strong>
      </div>
      <div className="trip-driver">
        {driver?.avatar ? (
          <img src={driver.avatar} alt={`รูปของ ${driver.name}`} />
        ) : (
          <span className="avatar small">{driver?.name.slice(0, 1) || "-"}</span>
        )}
        <span>
          <small>ผู้ขับรถ</small>
          <strong>{driver?.name || "กำลังระบุคนขับ"}</strong>
        </span>
        <span className="seat-capacity">{van.capacity} ที่นั่ง</span>
      </div>
      <p className="trip-stops">จุดรับ–ส่ง: {tripStops(van).join(" → ")}</p>
      <button
        className="btn primary full"
        disabled={van.status === "Completed" || van.status === "Accident" || free === 0}
        onClick={() => onBook(van)}
      >
        เลือกเที่ยวนี้ <ArrowRight size={16} />
      </button>
    </article>
  );
}
