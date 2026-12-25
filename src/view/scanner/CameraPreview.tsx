import { QrCode } from "lucide-react";
import type { ScannerController } from "../../controller/pages/useScannerController";

export function CameraPreview({ scanner }: { scanner: ScannerController }) {
  const { cameraStatus, videoRef, canvasRef } = scanner;
  return (
    <div className={`camera-scanner ${cameraStatus}`}>
      <video
        ref={videoRef}
        className="camera-preview"
        autoPlay
        muted
        playsInline
        aria-label="ภาพจากกล้องสำหรับสแกน QR ตั๋ว"
      />
      <canvas ref={canvasRef} hidden />
      {cameraStatus === "active" ? (
        <>
          <div className="camera-guide" aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
          </div>
          <span className="camera-live">
            <i /> กำลังค้นหา QR Code
          </span>
        </>
      ) : (
        <div className="camera-placeholder">
          <QrCode size={64} />
          <strong>
            {cameraStatus === "starting"
              ? "กำลังเปิดกล้อง..."
              : "พร้อมสแกน QR ตั๋ว"}
          </strong>
          <span>วาง QR ให้อยู่ภายในกรอบ กล้องจะสแกนอัตโนมัติ</span>
        </div>
      )}
    </div>
  );
}
