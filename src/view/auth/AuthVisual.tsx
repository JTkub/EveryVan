import { BusFront } from "lucide-react";

export function AuthVisual() {
  return (
    <div className="auth-visual">
      <div className="auth-brand">
        <span className="brand-mark">
          <BusFront size={21} />
        </span>
        <span className="auth-brand-name">
          Every<span>Van</span>
        </span>
      </div>
      <div className="auth-copy">
        <p className="eyebrow">SMART VAN TICKETING</p>
        <h1>
          เดินทางทุกวัน
          <br />
          <em>ง่ายกว่าเดิม</em>
        </h1>
        <p>
          ระบบจองรถตู้สำหรับผู้โดยสาร คนขับ ทีมจัดคิว และฝ่ายบัญชีในที่เดียว
        </p>
      </div>
      <div className="auth-route">
        <span>กรุงเทพฯ</span>
        <i />
        <span>ทุกปลายทาง</span>
      </div>
    </div>
  );
}
