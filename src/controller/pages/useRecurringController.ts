import { useEffect, useState } from "react";
import { useVan } from "../../context/VanContext";
import { api } from "../../services/api";
import { emptyRecurringForm } from "../../utils/form/emptyRecurringForm";
import { vehicleCapacity } from "../../utils/vehicle";
import type { RecurringSchedule, RecurringScheduleInput } from "../../types/domain";

/** รายการและฟอร์มคิวสายประจำ */
export function useRecurringController() {
  const { refreshDatabase } = useVan();
  const [items, setItems] = useState<RecurringSchedule[]>([]);
  const [form, setForm] = useState(emptyRecurringForm);
  const [editing, setEditing] = useState<number>();
  const [stops, setStops] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [loading, setLoading] = useState(true);
  const load = async () => {
    setLoading(true);
    try { setItems(await api.recurring.list()); }
    catch (e) { setError(e instanceof Error ? e.message : "โหลดสายประจำไม่สำเร็จ"); }
    finally { setLoading(false); }
  };
  useEffect(() => { void load(); }, []);
  const change = <K extends keyof RecurringScheduleInput>(key: K, value: RecurringScheduleInput[K]) => setForm(prev => ({ ...prev, [key]: value }));
  const save = async (e: React.FormEvent) => {
    e.preventDefault(); setBusy(true); setError(""); setMessage("");
    try {
      const result = await api.recurring.save({ ...form, total_seats: vehicleCapacity(form.vehicle_type), drop_off_points: stops.split("\n").map(p => p.trim()).filter(Boolean) }, editing);
      setMessage(`บันทึกสายประจำแล้ว สร้างเที่ยวใหม่ ${result.created} เที่ยว`);
      setForm(emptyRecurringForm()); setStops(""); setEditing(undefined);
      await load(); await refreshDatabase();
    } catch (e) { setError(e instanceof Error ? e.message : "บันทึกไม่สำเร็จ"); }
    finally { setBusy(false); }
  };
  const toggle = async (item: RecurringSchedule) => {
    setBusy(true); setError(""); setMessage("");
    try {
      await api.recurring.save({ ...item, enabled: !item.enabled }, item.recurring_id);
      setMessage(item.enabled ? "พักสายประจำแล้ว เที่ยวที่มีการจองหรือปรับเฉพาะวันยังคงอยู่" : "เปิดสายประจำแล้ว");
      await load(); await refreshDatabase();
    } catch (e) { setError(e instanceof Error ? e.message : "ปรับสถานะไม่สำเร็จ"); }
    finally { setBusy(false); }
  };

  return {
    items,
    form,
    setForm,
    editing,
    setEditing,
    stops,
    setStops,
    error,
    setError,
    message,
    setMessage,
    busy,
    loading,
    load,
    change,
    save,
    toggle,
  };
}

export type RecurringController = ReturnType<typeof useRecurringController>;
