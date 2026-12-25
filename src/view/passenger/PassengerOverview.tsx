import { ArrowRight, Clock3, MapPin, Search, Ticket } from "lucide-react";
import {
  usePassengerOverviewController,
} from "../../controller/pages/usePassengerOverviewController";
import { thaiTodayLong } from "../../utils/date";
import { EmptyState } from "../shared/EmptyState";
import { Stat } from "../shared/Stat";
import { TripCard } from "../shared/TripCard";
import { HeroBanner } from "./HeroBanner";
import type { Van } from "../../types/domain";
import type { NavKey } from "../../types/navigation";

export function PassengerOverview({
  onNavigate,
  onBook,
}: {
  onNavigate: (key: NavKey) => void;
  onBook: (van: Van) => void;
}) {
  const overview = usePassengerOverviewController();
  const { currentUser, vans, upcoming, myBookings } = overview;
  return (
    <div className="page-stack">
      <section className="welcome-row">
        <div>
          <p className="eyebrow accent">{thaiTodayLong()}</p>
          <h2>
            สวัสดี, {currentUser?.profile.name.split(" ")[0] || "ผู้โดยสาร"}{" "}
            <span className="wave">✦</span>
          </h2>
          <p className="muted">พร้อมออกเดินทางไปที่ไหนวันนี้?</p>
        </div>
        <button className="btn primary" onClick={() => onNavigate("book")}>
          <Search size={17} /> ค้นหาเที่ยวรถ
        </button>
      </section>
      <HeroBanner onNavigate={onNavigate} />
      <div className="stats-grid">
        <Stat
          icon={Ticket}
          label="ตั๋วที่ใช้งานอยู่"
          value={myBookings.length}
          note="ดูรายละเอียดตั๋วของคุณ"
          tone="blue"
        />
        <Stat
          icon={Clock3}
          label="เที่ยวรถวันนี้"
          value={upcoming.length}
          note="มีรอบให้เลือก"
          tone="mint"
        />
        <Stat
          icon={MapPin}
          label="เส้นทางทั้งหมด"
          value={new Set(vans.map((v) => v.destination)).size}
          note="ปลายทางยอดนิยม"
          tone="purple"
        />
      </div>
      <section className="section-head">
        <div>
          <h3>เที่ยวรถแนะนำ</h3>
          <p className="muted">รอบรถที่กำลังเปิดให้จอง</p>
        </div>
        <button className="text-button" onClick={() => onNavigate("book")}>
          ดูทั้งหมด <ArrowRight size={15} />
        </button>
      </section>
      <div className="trip-grid">
        {upcoming.map((v) => (
          <TripCard key={v.id} van={v} onBook={onBook} />
        ))}
        {upcoming.length === 0 && (
          <EmptyState text="ยังไม่มีเที่ยวรถที่เปิดให้จอง" />
        )}
      </div>
    </div>
  );
}
