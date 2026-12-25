import { QrCode } from "lucide-react";
import type { ScannerController } from "../../controller/pages/useScannerController";

export function CameraActions({ scanner }: { scanner: ScannerController }) {
  const { result, cameraStatus, checking, stopCamera, startCamera } = scanner;
  return (
    <div className="camera-actions">
      {cameraStatus === "active" ? (
        <button className="btn outline full" onClick={stopCamera}>
          ปิดกล้อง
        </button>
      ) : (
        <button
          className="btn primary full"
          disabled={cameraStatus === "starting" || checking}
          onClick={() => void startCamera()}
        >
          <QrCode size={17} />
          {cameraStatus === "starting"
            ? "กำลังเปิดกล้อง..."
            : checking
              ? "กำลังตรวจสอบ..."
              : result
                ? "สแกนตั๋วใบถัดไป"
                : "เปิดกล้องสแกน QR"}
        </button>
      )}
    </div>
  );
}
