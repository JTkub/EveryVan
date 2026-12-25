import { RecurringRow } from "./RecurringRow";
import type { RecurringController } from "../../controller/pages/useRecurringController";

export function RecurringList({ recurring }: { recurring: RecurringController }) {
  const { items, setError, busy, loading, load } = recurring;
  return (
    <div className="card-panel">
      <div className="section-head compact">
        <h3>สายประจำ</h3>
        <button className="btn small outline" disabled={busy || loading} onClick={() => { setError(""); void load(); }}>โหลดใหม่</button>
      </div>
      {loading ? (
        <p className="muted">กำลังโหลด...</p>
      ) : items.length === 0 ? (
        <p className="muted">ยังไม่มีสายประจำ เพิ่มรายการด้านล่างเพื่อเริ่มจัดคิวอัตโนมัติ</p>
      ) : (
        items.map((item) => (
          <RecurringRow key={item.recurring_id} recurring={recurring} item={item} />
        ))
      )}
    </div>
  );
}
