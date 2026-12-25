import { ArrowRight, BusFront, Grid2X2, UsersRound } from "lucide-react";
import { useVan } from "../../context/VanContext";
import { thaiDate } from "../../utils/date";
import { statusClass, statusText } from "../../utils/status";
import { EmptyState } from "../shared/EmptyState";
import { Stat } from "../shared/Stat";
import type { NavKey } from "../../types/navigation";

export function QueueOverview({ onNavigate }: { onNavigate: (key: NavKey) => void }) {
  const { vans, bookings } = useVan();
  return (
    <div className="page-stack">
      <div className="welcome-row">
        <div>
          <p className="eyebrow accent">QUEUE CONTROL</p>
          <h2>ภาพรวมคิวรถ</h2>
          <p className="muted">
            จัดเวลาเที่ยวรถและติดตามจำนวนที่นั่งว่างของแต่ละรอบ
          </p>
        </div>
      </div>
      <div className="stats-grid">
        <Stat
          icon={BusFront}
          label="เที่ยวรถที่เปิด"
          value={vans.filter((v) => v.status === "Waiting").length}
          note="พร้อมจัดคิว"
          tone="blue"
        />
        <Stat
          icon={UsersRound}
          label="ผู้โดยสารที่จอง"
          value={bookings.filter((b) => b.status !== "Cancelled").length}
          note="รวมทุกเที่ยว"
          tone="purple"
        />
        <Stat
          icon={Grid2X2}
          label="ที่นั่งว่าง"
          value={vans.reduce(
            (sum, v) => sum + v.capacity - v.occupiedSeats.length,
            0,
          )}
          note="เลือกเที่ยวรถได้"
          tone="mint"
        />
      </div>
      <div className="card-panel">
        <div className="section-head compact">
          <div>
            <h3>สถานะรถและที่นั่งว่าง</h3>
            <p className="muted">อัปเดตจากรอบเดินรถล่าสุด</p>
          </div>
          <button
            className="text-button"
            onClick={() => onNavigate("operations")}
          >
            จัดการเวลา <ArrowRight size={15} />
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
                {thaiDate(v.date)} · ออก {v.departureTime} น. · ถึง{" "}
                {v.arrivalTime || "-"} น. · {v.plateNo}
              </small>
            </div>
            <strong>ว่าง {v.capacity - v.occupiedSeats.length}</strong>
            <span className={`status-pill ${statusClass(v.status)}`}>
              {statusText[v.status]}
            </span>
          </div>
        ))}
        {vans.length === 0 && <EmptyState text="ยังไม่มีเที่ยวรถสำหรับจัดคิว" />}
      </div>
    </div>
  );
}
