import { ArrowRight, BusFront } from "lucide-react";
import { thaiDate } from "../../utils/date";
import { statusClass, statusText } from "../../utils/status";
import { EmptyState } from "../shared/EmptyState";
import type { Van } from "../../types/domain";
import type { NavKey } from "../../types/navigation";

export function TripStatusPanel({
  vans,
  onNavigate,
}: {
  vans: Van[];
  onNavigate: (key: NavKey) => void;
}) {
  return (
    <div className="card-panel">
      <div className="section-head compact">
        <div>
          <h3>สถานะเที่ยวรถ</h3>
          <p className="muted">อัปเดตล่าสุดจากระบบ</p>
        </div>
        <button
          className="text-button"
          onClick={() => onNavigate("operations")}
        >
          จัดการ <ArrowRight size={15} />
        </button>
      </div>
      {vans.map((v) => (
        <div className="admin-trip-row" key={v.id}>
          <div className="mini-icon">
            <BusFront size={18} />
          </div>
          <div>
            <strong>{v.origin} → {v.destination}</strong>
            <small>
              {thaiDate(v.date)} · {v.departureTime} น. · {v.plateNo}
            </small>
          </div>
          <div className="admin-progress">
            <span>
              {v.occupiedSeats.length}/{v.capacity} ที่นั่ง
            </span>
            <div>
              <i
                style={{
                  width: `${Math.min(100, (v.occupiedSeats.length / v.capacity) * 100)}%`,
                }}
              />
            </div>
          </div>
          <span className={`status-pill ${statusClass(v.status)}`}>
            {statusText[v.status]}
          </span>
        </div>
      ))}
      {vans.length === 0 && <EmptyState text="ยังไม่มีเที่ยวรถในระบบ" />}
    </div>
  );
}
