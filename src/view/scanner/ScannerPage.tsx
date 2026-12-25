import { useScannerController } from "../../controller/pages/useScannerController";
import { CameraActions } from "./CameraActions";
import { CameraPreview } from "./CameraPreview";
import { ManualScan } from "./ManualScan";
import { ScanResult } from "./ScanResult";

export function ScannerPage() {
  const scanner = useScannerController();
  const { result, error } = scanner;
  return (
    <div className="page-stack narrow">
      <div className="page-intro">
        <div>
          <p className="eyebrow accent">TICKET VALIDATION</p>
          <h2>สแกน QR ตั๋วด้วยกล้อง</h2>
          <p className="muted">
            หันกล้องไปที่ QR บนตั๋ว ระบบตรวจสอบและเช็กอินขึ้นรถให้อัตโนมัติ
          </p>
        </div>
        <span className="live-tag">
          <i /> SECURE
        </span>
      </div>
      <div className="card-panel scanner-card">
        <CameraPreview scanner={scanner} />
        <CameraActions scanner={scanner} />
        {error && (
          <div className="alert error" role="alert">
            {error}
          </div>
        )}
        {result && <ScanResult result={result} />}
        <ManualScan scanner={scanner} />
      </div>
    </div>
  );
}
