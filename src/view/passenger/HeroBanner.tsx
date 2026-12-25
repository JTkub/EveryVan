import { ArrowRight, BusFront } from "lucide-react";
import type { NavKey } from "../../types/navigation";

export function HeroBanner({ onNavigate }: { onNavigate: (key: NavKey) => void }) {
  return (
    <section className="hero-banner">
      <div>
        <span className="hero-kicker">เดินทางง่ายขึ้นในทุกวัน</span>
        <h2>
          จองรถตู้ของคุณ
          <br />
          <em>ได้ในไม่กี่ขั้นตอน</em>
        </h2>
        <p>
          เลือกเส้นทางและที่นั่งที่ต้องการ พร้อมรับตั๋วอิเล็กทรอนิกส์ทันที
        </p>
        <button className="btn light" onClick={() => onNavigate("book")}>
          เริ่มจองตั๋ว <ArrowRight size={16} />
        </button>
      </div>
      <div className="hero-art">
        <div className="sun" />
        <div className="road" />
        <BusFront size={100} />
      </div>
    </section>
  );
}
