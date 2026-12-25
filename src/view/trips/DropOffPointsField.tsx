import { X } from "lucide-react";
import type { CreateTripController } from "../../controller/pages/useCreateTripController";

export function DropOffPointsField({ trip }: { trip: CreateTripController }) {
  const { dropOffPoints, setDropOffPoints, dropOffInput, setDropOffInput } = trip;
  const addPoint = () => {
    const point = dropOffInput.trim();
    if (point && !dropOffPoints.includes(point)) {
      setDropOffPoints([...dropOffPoints, point]);
      setDropOffInput("");
    }
  };
  return (
    <div className="field">
      <label>จุดรับ–ส่งระหว่างทาง (เรียงตามเส้นทาง)</label>
      <div className="inline-form">
        <input value={dropOffInput} placeholder="เช่น ประตูท่าแพ" onChange={(e) => setDropOffInput(e.target.value)} />
        <button type="button" className="btn secondary" onClick={addPoint}>เพิ่มจุด</button>
      </div>
      <div className="stop-chips">
        {dropOffPoints.map((point) => (
          <span className="stop-chip" key={point}>
            {point}
            <button type="button" aria-label={`ลบ ${point}`} onClick={() => setDropOffPoints(dropOffPoints.filter((item) => item !== point))}><X size={13} /></button>
          </span>
        ))}
      </div>
      <small className="field-hint">เพิ่มได้สูงสุด 30 จุด ใช้ได้ทั้งขึ้นและลงรถตามลำดับ ปลายทางจะอยู่ท้ายเส้นทางเสมอ</small>
    </div>
  );
}
