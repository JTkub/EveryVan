import { EmptyState } from "../shared/EmptyState";
import type { FollowersController } from "../../controller/pages/useFollowersController";

export function OutgoingFollowers({ followers }: { followers: FollowersController }) {
  const { data, remove } = followers;
  return (
    <section className="card-panel">
      <h3>ผู้ติดตามที่คุณเพิ่ม</h3>
      {data.outgoing.map((item) => (
        <div className="passenger-row" key={item.id}>
          <div className="avatar small">{item.name.slice(0, 1)}</div>
          <div>
            <strong>{item.name}</strong>
            <small>{item.relationship} · สถานะ {item.status}</small>
          </div>
          <button className="btn small danger-outline" onClick={() => void remove(item.id)}>ลบ</button>
        </div>
      ))}
      {!data.outgoing.length && <EmptyState text="ยังไม่ได้เพิ่มผู้ติดตาม" />}
    </section>
  );
}
