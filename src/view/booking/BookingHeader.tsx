import { Check } from "lucide-react";

export function BookingHeader({ step }: { step: number }) {
  return (
    <div className="page-intro">
      <div>
        <p className="eyebrow accent">BOOK A RIDE</p>
        <h2>จองเที่ยวรถตู้</h2>
        <p className="muted">เลือกเที่ยวรถที่เหมาะกับแผนการเดินทางของคุณ</p>
      </div>
      <div className="stepper">
        {["เที่ยวรถ", "ที่นั่ง", "ยืนยัน", "ชำระเงิน"].map((s, i) => (
          <div
            className={
              step > i + 1 ? "done" : step === i + 1 ? "current" : ""
            }
            key={s}
          >
            <span>{step > i + 1 ? <Check size={13} /> : i + 1}</span>
            {s}
          </div>
        ))}
      </div>
    </div>
  );
}
