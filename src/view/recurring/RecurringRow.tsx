import type { RecurringController } from "../../controller/pages/useRecurringController";
import type { RecurringSchedule } from "../../types/domain";

export function RecurringRow({
  recurring,
  item,
}: {
  recurring: RecurringController;
  item: RecurringSchedule;
}) {
  const {
    setForm,
    setEditing,
    setStops,
    setError,
    setMessage,
    busy,
    toggle,
  } = recurring;
  const edit = () => {
    setEditing(item.recurring_id);
    setForm({ ...item, price: Number(item.price) });
    setStops(item.drop_off_points.join("\n"));
    setError("");
    setMessage("");
  };
  return (
    <div className="recurring-row">
      <div>
        <strong>{item.origin} → {item.destination} · {item.departure_time} น.</strong>
        <p className="muted">{item.license_plate} · {item.driver_name} · {Number(item.price).toLocaleString()} บาท</p>
        <small>{item.enabled ? "เปิดใช้งานทุกวัน" : "พักสายประจำ"} · เริ่ม {item.start_date}</small>
      </div>
      <div className="action-buttons">
        <button type="button" className="btn small outline" disabled={busy} onClick={edit}>แก้ไข</button>
        <button type="button" className="btn small outline" disabled={busy} onClick={() => void toggle(item)}>{item.enabled ? "พักสาย" : "เปิดสาย"}</button>
      </div>
    </div>
  );
}
