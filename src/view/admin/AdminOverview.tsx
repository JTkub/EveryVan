import { BusFront, CircleDollarSign, Settings2, Ticket } from "lucide-react";
import {
  useAdminOverviewController,
} from "../../controller/pages/useAdminOverviewController";
import { Stat } from "../shared/Stat";
import { RevenuePanel } from "./RevenuePanel";
import { TripStatusPanel } from "./TripStatusPanel";
import type { NavKey } from "../../types/navigation";

export function AdminOverview({ onNavigate }: { onNavigate: (key: NavKey) => void }) {
  const admin = useAdminOverviewController();
  const { vans, revenue, todayBookings } = admin;
  return (
    <div className="page-stack">
      <div className="welcome-row">
        <div>
          <p className="eyebrow accent">ADMIN CONTROL CENTER</p>
          <h2>ภาพรวมระบบ</h2>
          <p className="muted">ติดตามการดำเนินงานของ EveryVan ในหน้าเดียว</p>
        </div>
        <button
          className="btn primary"
          onClick={() => onNavigate("operations")}
        >
          <Settings2 size={16} /> จัดการเที่ยวรถ
        </button>
      </div>
      <div className="stats-grid">
        <Stat
          icon={BusFront}
          label="เที่ยวรถทั้งหมด"
          value={vans.length}
          note="ที่สร้างในระบบ"
          tone="blue"
        />
        <Stat
          icon={Ticket}
          label="การจองวันนี้"
          value={todayBookings}
          note="รวมทุกสถานะ"
          tone="purple"
        />
        <Stat
          icon={CircleDollarSign}
          label="รายรับสะสม"
          value={`${revenue.toLocaleString()} ฿`}
          note="จากการชำระสำเร็จ"
          tone="mint"
        />
      </div>
      <div className="admin-grid">
        <TripStatusPanel vans={vans} onNavigate={onNavigate} />
        <RevenuePanel revenue={revenue} onNavigate={onNavigate} />
      </div>
    </div>
  );
}
