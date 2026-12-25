import { ArrowRight } from "lucide-react";
import { thaiDate } from "../../utils/date";
import { statusClass, statusText } from "../../utils/status";
import type { Van } from "../../types/domain";
import type { NavKey } from "../../types/navigation";

export function NextTripCard({
  nextTrip,
  onNavigate,
}: {
  nextTrip: Van;
  onNavigate: (key: NavKey) => void;
}) {
  return (
    <div className="card-panel driver-next-trip">
      <div className="section-head compact">
        <div>
          <p className="eyebrow accent">NEXT ASSIGNMENT</p>
          <h3>เที่ยวรถถัดไป</h3>
        </div>
        <span className={`status-pill ${statusClass(nextTrip.status)}`}>
          {statusText[nextTrip.status]}
        </span>
      </div>
      <div className="driver-route-summary">
        <div>
          <small>ต้นทาง</small>
          <strong>{nextTrip.origin}</strong>
        </div>
        <ArrowRight size={22} />
        <div>
          <small>ปลายทาง</small>
          <strong>{nextTrip.destination}</strong>
        </div>
        <div>
          <small>วันและเวลา</small>
          <strong>
            {thaiDate(nextTrip.date)} · {nextTrip.departureTime} น.
          </strong>
        </div>
        <div>
          <small>ทะเบียนรถ</small>
          <strong>{nextTrip.plateNo}</strong>
        </div>
      </div>
      <button
        className="btn primary"
        onClick={() => onNavigate("operations")}
      >
        เปิดหน้าจัดการเที่ยวรถ <ArrowRight size={16} />
      </button>
    </div>
  );
}
