import { Check, CircleDollarSign } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import type { BookingController } from "../../controller/pages/useBookingController";
import type { Booking } from "../../types/domain";

export function PaymentStep({
  flow,
  booking,
}: {
  flow: BookingController;
  booking: Booking;
}) {
  const { selectedVan, busy, pay } = flow;
  return (
    <div className="center-card card-panel">
      <div className="payment-icon">
        <CircleDollarSign size={28} />
      </div>
      <p className="eyebrow accent">SECURE PAYMENT</p>
      <h2>ชำระเงินเพื่อยืนยันตั๋ว</h2>
      <p className="muted">
        สแกน QR พร้อมเพย์ด้านล่างเพื่อชำระเงิน ภายใน 5 นาที
      </p>
      <div className="fake-qr">
        <QRCodeSVG
          value={`promptpay-demo:${booking.id}:${selectedVan?.price || 0}`}
          size={112}
        />
      </div>
      <strong className="payment-amount">
        {selectedVan?.price.toLocaleString()} บาท
      </strong>
      <span className="booking-code">รหัสการจอง {booking.id}</span>
      <button className="btn primary" onClick={pay} disabled={busy}>
        {busy ? "กำลังตรวจสอบ..." : "จำลองการชำระเงิน"} <Check size={16} />
      </button>
    </div>
  );
}
