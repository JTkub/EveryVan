import type { ScannerController } from "../../controller/pages/useScannerController";

export function ScanResult({ result }: { result: NonNullable<ScannerController["result"]> }) {
  return (
    <div
      className={`scan-result ${result.valid ? "valid" : "invalid"}`}
      aria-live="polite"
    >
      <strong>
        {result.valid ? (result.already_checked_in ? "✓ ตั๋วนี้เช็กอินแล้ว" : "✓ เช็กอินขึ้นรถสำเร็จ") : "✕ ตั๋วใช้ไม่ได้"}
      </strong>
      <span>สถานะการชำระเงิน: {result.payment_status === "success" ? "ชำระแล้ว" : result.payment_status}</span>
      <span>ที่นั่ง: {result.ticket?.seat_number || "-"}</span>
    </div>
  );
}
