import { QrCode } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import type { Booking } from "../../types/domain";

export function TicketQr({ b }: { b: Booking }) {
  return (
    <div className="ticket-qr">
      {b.qrCode ? (
        <QRCodeSVG value={b.qrCode} size={112} />
      ) : (
        <div className="qr-pattern">
          <QrCode size={68} />
        </div>
      )}
      <small>
        {b.ticketId || b.qrCode
          ? "สแกน QR เมื่อขึ้นรถ"
          : "ชำระเงินเพื่อรับ QR"}
      </small>
    </div>
  );
}
