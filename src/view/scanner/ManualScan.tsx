import type { ScannerController } from "../../controller/pages/useScannerController";

export function ManualScan({ scanner }: { scanner: ScannerController }) {
  const { value, setValue, checking, check, stopCamera } = scanner;
  return (
    <details className="manual-scan">
      <summary>กรอกรหัสตั๋วแทนเมื่อกล้องใช้งานไม่ได้</summary>
      <div className="manual-scan-controls">
        <div className="field">
          <label>QR Code / รหัสตั๋ว</label>
          <input
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="วางข้อความจาก QR Code"
          />
        </div>
        <button
          className="btn outline"
          disabled={!value.trim() || checking}
          onClick={() => {
            stopCamera();
            void check();
          }}
        >
          {checking ? "กำลังเช็กอิน..." : "เช็กอินด้วยรหัสตั๋ว"}
        </button>
      </div>
    </details>
  );
}
