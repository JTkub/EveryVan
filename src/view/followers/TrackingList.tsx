import { EmptyState } from "../shared/EmptyState";
import type { FollowersController } from "../../controller/pages/useFollowersController";

export function TrackingList({ followers }: { followers: FollowersController }) {
  const { data } = followers;
  return (
    <section className="card-panel">
      <h3>สถานะรถของคนที่ติดตาม</h3>
      <p className="muted">อัปเดตตำแหน่งล่าสุดอัตโนมัติทุก 5 วินาที</p>
      {data.tracking.map((item) => (
        <div className="passenger-row" key={item.id}>
          <div className="avatar small">{item.name.slice(0, 1)}</div>
          <div>
            <strong>{item.name} <span className="muted">({item.relationship})</span></strong>
            <small>{item.trip_status ? `รถถึง ${item.current_stop || "ระหว่างเส้นทาง"} · ปลายทาง ${item.destination} · ${item.trip_status}` : "ยังไม่มีเที่ยวรถที่กำลังเดินทาง"}</small>
            {item.current_stop_updated_at && (
              <small>อัปเดตล่าสุด {new Date(item.current_stop_updated_at).toLocaleTimeString("th-TH", { hour: "2-digit", minute: "2-digit" })}</small>
            )}
          </div>
        </div>
      ))}
      {!data.tracking.length && <EmptyState text="ยังไม่มีคนที่อนุญาตให้คุณติดตาม" />}
    </section>
  );
}
