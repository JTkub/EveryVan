import { useRecurringController } from "../../controller/pages/useRecurringController";
import { RecurringForm } from "./RecurringForm";
import { RecurringList } from "./RecurringList";

export function RecurringSchedules() {
  const recurring = useRecurringController();
  const { error, message } = recurring;
  return (
    <section className="page-stack recurring-schedules">
      <div className="page-intro">
        <div>
          <p className="eyebrow accent">DAILY QUEUE</p>
          <h2>คิวสายประจำอัตโนมัติ</h2>
          <p className="muted">สร้างเที่ยวทุกวันล่วงหน้า 7 วัน ตามเวลาประเทศไทย</p>
        </div>
      </div>
      {error && <div className="alert error" role="alert">{error}</div>}
      {message && <div className="scan-result valid" role="status">{message}</div>}
      <RecurringList recurring={recurring} />
      <RecurringForm recurring={recurring} />
    </section>
  );
}
