import { ArrowRight, Check } from "lucide-react";
import { thaiDate } from "../../utils/date";
import type { BookingController } from "../../controller/pages/useBookingController";
import type { Van } from "../../types/domain";

export function ConfirmStep({
  flow,
  selectedVan,
}: {
  flow: BookingController;
  selectedVan: Van;
}) {
  const { seat, point, dropOffPoint, date, setStep, busy, createBooking } = flow;
  return (
    <div className="center-card card-panel">
      <div className="confirm-icon">
        <Check size={25} />
      </div>
      <p className="eyebrow accent">CHECK YOUR DETAILS</p>
      <h2>ตรวจสอบข้อมูลการจอง</h2>
      <p className="muted">กรุณาตรวจสอบรายละเอียดให้ถูกต้องก่อนยืนยัน</p>
      <div className="confirm-grid">
        <div>
          <span>เส้นทาง</span>
          <strong>{point} → {dropOffPoint}</strong>
        </div>
        <div>
          <span>วันและเวลา</span>
          <strong>
            {thaiDate(date)} · {selectedVan.departureTime} น.
          </strong>
        </div>
        <div>
          <span>ที่นั่ง</span>
          <strong>หมายเลข {seat}</strong>
        </div>
        <div>
          <span>จุดขึ้นรถ</span>
          <strong>{point}</strong>
        </div>
        <div>
          <span>จุดลงรถ</span>
          <strong>{dropOffPoint}</strong>
        </div>
      </div>
      <div className="confirm-actions">
        <button className="btn outline" onClick={() => setStep(2)}>
          ย้อนกลับ
        </button>
        <button
          className="btn primary"
          onClick={createBooking}
          disabled={busy}
        >
          {busy ? "กำลังบันทึก..." : "ยืนยันการจอง"}{" "}
          <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
}
