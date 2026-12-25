import { RecurringSchedules } from "../recurring/RecurringSchedules";
import { CreateTripForm } from "./CreateTripForm";

export function CreateTripPage() {
  return (
    <div className="page-stack narrow">
      <div className="page-intro">
        <div>
          <p className="eyebrow accent">TRIP MANAGEMENT</p>
          <h2>เพิ่มเที่ยวรถ</h2>
          <p className="muted">กำหนดรถ คนขับ ต้นทาง ปลายทาง และเวลาออกเดินทาง</p>
        </div>
      </div>
      <RecurringSchedules />
      <CreateTripForm />
    </div>
  );
}
