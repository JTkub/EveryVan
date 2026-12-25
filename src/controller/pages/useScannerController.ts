import { useEffect, useRef, useState } from "react";
import { useVan } from "../../context/VanContext";
import { api } from "../../services/api";

/** เปิดกล้อง อ่าน QR และส่งตรวจตั๋ว */
export function useScannerController() {
  const { refreshDatabase } = useVan();
  const [value, setValue] = useState("");
  const [result, setResult] = useState<{
    valid: boolean;
    payment_status: string;
    already_checked_in: boolean;
    ticket?: { seat_number?: string };
  } | null>(null);
  const [error, setError] = useState("");
  const [cameraStatus, setCameraStatus] = useState<
    "idle" | "starting" | "active" | "error"
  >("idle");
  const [checking, setChecking] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const frameRef = useRef<number | null>(null);
  const processingRef = useRef(false);
  const lastFrameRef = useRef(0);

  const releaseCamera = () => {
    if (frameRef.current !== null) {
      cancelAnimationFrame(frameRef.current);
      frameRef.current = null;
    }
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
    if (videoRef.current) videoRef.current.srcObject = null;
  };

  useEffect(
    () => () => {
      if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
      streamRef.current?.getTracks().forEach((track) => track.stop());
    },
    [],
  );

  const check = async (code = value) => {
    const normalizedCode = code.trim();
    if (!normalizedCode || processingRef.current) return;
    processingRef.current = true;
    setChecking(true);
    setError("");
    setResult(null);
    try {
      setResult(await api.scanner.scan(normalizedCode));
      await refreshDatabase();
    } catch (e) {
      setError(e instanceof Error ? e.message : "ตรวจสอบ QR ไม่สำเร็จ");
    } finally {
      processingRef.current = false;
      setChecking(false);
    }
  };

  const stopCamera = () => {
    releaseCamera();
    setCameraStatus("idle");
  };

  const startCamera = async () => {
    releaseCamera();
    setError("");
    setResult(null);
    setValue("");
    if (!navigator.mediaDevices?.getUserMedia) {
      setCameraStatus("error");
      setError(
        "อุปกรณ์หรือเบราว์เซอร์นี้ไม่รองรับกล้อง กรุณาเปิดผ่าน Chrome หรือ Safari บน HTTPS/localhost",
      );
      return;
    }
    setCameraStatus("starting");
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: false,
        video: {
          facingMode: { ideal: "environment" },
          width: { ideal: 1280 },
          height: { ideal: 720 },
        },
      });
      streamRef.current = stream;
      const video = videoRef.current;
      const canvas = canvasRef.current;
      if (!video || !canvas) throw new Error("camera_not_ready");
      video.srcObject = stream;
      await video.play();
      const { default: decodeQr } = await import("jsqr");
      setCameraStatus("active");
      lastFrameRef.current = 0;

      const scanFrame = (timestamp: number) => {
        if (!streamRef.current || !videoRef.current || !canvasRef.current)
          return;
        if (
          timestamp - lastFrameRef.current >= 160 &&
          video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA &&
          video.videoWidth > 0
        ) {
          lastFrameRef.current = timestamp;
          const scale = Math.min(1, 960 / video.videoWidth);
          canvas.width = Math.max(1, Math.round(video.videoWidth * scale));
          canvas.height = Math.max(1, Math.round(video.videoHeight * scale));
          const context = canvas.getContext("2d", { willReadFrequently: true });
          if (context) {
            context.drawImage(video, 0, 0, canvas.width, canvas.height);
            const image = context.getImageData(
              0,
              0,
              canvas.width,
              canvas.height,
            );
            const detected = decodeQr(image.data, image.width, image.height, {
              inversionAttempts: "attemptBoth",
            })?.data;
            if (detected) {
              setValue(detected);
              releaseCamera();
              setCameraStatus("idle");
              void check(detected);
              return;
            }
          }
        }
        frameRef.current = requestAnimationFrame(scanFrame);
      };
      frameRef.current = requestAnimationFrame(scanFrame);
    } catch (cameraError) {
      releaseCamera();
      setCameraStatus("error");
      const name =
        cameraError instanceof DOMException ? cameraError.name : "CameraError";
      if (name === "NotAllowedError" || name === "SecurityError") {
        setError(
          "ไม่ได้รับอนุญาตให้ใช้กล้อง กรุณากดอนุญาตกล้องในการตั้งค่าเบราว์เซอร์แล้วลองใหม่",
        );
      } else if (name === "NotFoundError") {
        setError("ไม่พบกล้องบนอุปกรณ์นี้");
      } else {
        setError("เปิดกล้องไม่สำเร็จ กรุณาปิดแอปอื่นที่กำลังใช้กล้องแล้วลองใหม่");
      }
    }
  };

  return {
    value,
    setValue,
    result,
    error,
    cameraStatus,
    checking,
    videoRef,
    canvasRef,
    check,
    stopCamera,
    startCamera,
  };
}

export type ScannerController = ReturnType<typeof useScannerController>;
