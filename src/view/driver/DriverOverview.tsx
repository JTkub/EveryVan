import { BusFront, Check, QrCode, UsersRound } from "lucide-react";
import {
  useDriverOverviewController,
} from "../../controller/pages/useDriverOverviewController";
import { EmptyState } from "../shared/EmptyState";
import { Stat } from "../shared/Stat";
import { NextTripCard } from "./NextTripCard";
import type { NavKey } from "../../types/navigation";

export function DriverOverview({ onNavigate }: { onNavigate: (key: NavKey) => void }) {
  const driverOverview = useDriverOverviewController();
  const { currentUser, activeTrips, passengerBookings, nextTrip } = driverOverview;
  return (
    <div className="page-stack">
      <div className="welcome-row">
        <div>
          <p className="eyebrow accent">DRIVER DASHBOARD</p>
          <h2>สวัสดี, {currentUser?.profile.name.split(" ")[0] || "คนขับ"}</h2>
          <p className="muted">ตรวจตารางงาน ผู้โดยสาร และสถานะเที่ยวรถของคุณ</p>
        </div>
        <button className="btn primary" onClick={() => onNavigate("scanner")}>
          <QrCode size={16} /> สแกนตั๋วผู้โดยสาร
        </button>
      </div>
      <div className="stats-grid">
        <Stat
          icon={BusFront}
          label="เที่ยวรถของฉัน"
          value={activeTrips.length}
          note="เที่ยวที่ยังดำเนินการอยู่"
          tone="blue"
        />
        <Stat
          icon={UsersRound}
          label="ผู้โดยสารทั้งหมด"
          value={passengerBookings.length}
          note="ไม่นับรายการที่ยกเลิก"
          tone="purple"
        />
        <Stat
          icon={Check}
          label="เช็กอินแล้ว"
          value={
            passengerBookings.filter((booking) => booking.status === "Boarded")
              .length
          }
          note="พร้อมออกเดินทาง"
          tone="mint"
        />
      </div>
      {nextTrip ? (
        <NextTripCard nextTrip={nextTrip} onNavigate={onNavigate} />
      ) : (
        <EmptyState text="ยังไม่มีเที่ยวรถที่มอบหมายให้คุณ" />
      )}
    </div>
  );
}
