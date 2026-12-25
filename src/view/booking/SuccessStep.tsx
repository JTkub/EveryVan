import { ArrowRight, Check } from "lucide-react";
import type { Booking } from "../../types/domain";

export function SuccessStep({ booking, onDone }: { booking: Booking; onDone: () => void }) {
  return (
    <div className="center-card card-panel success-card">
      <div className="success-icon">
        <Check size={30} />
      </div>
      <p className="eyebrow accent">BOOKING CONFIRMED</p>
      <h2>จองตั๋วสำเร็จแล้ว</h2>
      <p className="muted">ตั๋วอิเล็กทรอนิกส์ของคุณพร้อมใช้งานแล้ว</p>
      <div className="ticket-preview">
        <div>
          <span>รหัสตั๋ว</span>
          <strong>{booking.id}</strong>
        </div>
        <div>
          <span>ที่นั่ง</span>
          <strong>{booking.seatNo}</strong>
        </div>
        <div>
          <span>สถานะ</span>
          <strong className="green-text">ชำระแล้ว</strong>
        </div>
      </div>
      <button className="btn primary" onClick={onDone}>
        ดูตั๋วของฉัน <ArrowRight size={16} />
      </button>
    </div>
  );
}
