import { useVan } from "../../context/VanContext";
import { emptyRecurringForm } from "../../utils/form/emptyRecurringForm";
import { VEHICLE_CAPACITIES } from "../../utils/vehicle";
import type { RecurringController } from "../../controller/pages/useRecurringController";

export function RecurringForm({ recurring }: { recurring: RecurringController }) {
  const { drivers } = useVan();
  const {
    form,
    setForm,
    editing,
    setEditing,
    stops,
    setStops,
    busy,
    change,
    save,
  } = recurring;
  return (
    <form className="card-panel trip-form" onSubmit={save}>
      <h3>{editing ? "แก้ไขสายประจำ" : "เพิ่มสายประจำ"}</h3>
      <p className="muted">การแก้ไขมีผลกับเที่ยวที่ยังไม่ออกเดินทาง ยังไม่มีผู้จอง และยังไม่ถูกปรับเฉพาะวัน</p>
      <div className="form-grid">
        <div className="field">
          <label htmlFor="recurring-origin">ต้นทาง</label>
          <input id="recurring-origin" required maxLength={150} value={form.origin} onChange={e => change("origin", e.target.value)} placeholder="เช่น พัทยา" />
        </div>
        <div className="field">
          <label htmlFor="recurring-destination">ปลายทาง</label>
          <input id="recurring-destination" required maxLength={150} value={form.destination} onChange={e => change("destination", e.target.value)} />
        </div>
        <div className="field">
          <label htmlFor="recurring-time">เวลาออกทุกวัน</label>
          <input id="recurring-time" type="time" required value={form.departure_time} onChange={e => change("departure_time", e.target.value)} />
        </div>
        <div className="field">
          <label htmlFor="recurring-start">วันที่เริ่ม</label>
          <input id="recurring-start" type="date" required value={form.start_date} onChange={e => change("start_date", e.target.value)} />
        </div>
        <div className="field">
          <label htmlFor="recurring-duration">ระยะเวลาเดินทาง (นาที)</label>
          <input id="recurring-duration" type="number" min={1} max={1440} required value={form.duration_minutes} onChange={e => change("duration_minutes", Number(e.target.value))} />
        </div>
        <div className="field">
          <label htmlFor="recurring-vehicle">ประเภทรถ</label>
          <select id="recurring-vehicle" value={form.vehicle_type} onChange={e => change("vehicle_type", e.target.value)}>{Object.entries(VEHICLE_CAPACITIES).map(([type, capacity]) => <option key={type} value={type}>{type} ({capacity} ที่นั่ง)</option>)}</select>
        </div>
        <div className="field">
          <label htmlFor="recurring-plate">ทะเบียนรถ</label>
          <input id="recurring-plate" required maxLength={20} value={form.license_plate} onChange={e => change("license_plate", e.target.value)} />
        </div>
        <div className="field">
          <label htmlFor="recurring-driver">คนขับ</label>
          <select id="recurring-driver" required value={form.driver_id || ""} onChange={e => change("driver_id", Number(e.target.value))}><option value="">เลือกคนขับ</option>{drivers.map(driver => <option key={driver.id} value={driver.id}>{driver.name}</option>)}</select>
        </div>
        <div className="field">
          <label htmlFor="recurring-fare">ค่าโดยสาร (บาท)</label>
          <input id="recurring-fare" required type="number" min={0} max={99999999.99} step="0.01" value={form.price} onChange={e => change("price", Number(e.target.value))} />
        </div>
        <div className="field">
          <label htmlFor="recurring-stops">จุดรับ–ส่งระหว่างทาง (เรียงตามเส้นทาง หนึ่งจุดต่อบรรทัด)</label>
          <textarea id="recurring-stops" rows={4} required value={stops} onChange={e => setStops(e.target.value)} />
          <small className="field-hint">ใช้ได้ทั้งขึ้นและลงรถตามลำดับ ปลายทางจะอยู่ท้ายเส้นทางเสมอ</small>
        </div>
      </div>
      <label className="recurring-enabled"><input type="checkbox" checked={form.enabled} onChange={e => change("enabled", e.target.checked)} /> เปิดสร้างคิวอัตโนมัติทุกวัน</label>
      <div className="form-actions">
        {editing && <button type="button" className="btn outline" disabled={busy} onClick={() => { setEditing(undefined); setForm(emptyRecurringForm()); setStops(""); }}>ยกเลิกแก้ไข</button>}
        <button className="btn primary" disabled={busy || !form.driver_id || !stops.trim()}>{busy ? "กำลังบันทึก..." : "บันทึกสายประจำ"}</button>
      </div>
    </form>
  );
}
