import type { FollowersController } from "../../controller/pages/useFollowersController";

export function FollowerForm({ followers }: { followers: FollowersController }) {
  const { phone, setPhone, relationship, setRelationship, add } = followers;
  return (
    <form className="card-panel form-grid" onSubmit={add}>
      <div className="field">
        <label>เบอร์โทรผู้ติดตาม</label>
        <input inputMode="tel" value={phone} onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))} required />
      </div>
      <div className="field">
        <label>ความสัมพันธ์ (ไม่เกิน 10 ตัวอักษร)</label>
        <input value={relationship} maxLength={10} onChange={(e) => setRelationship(e.target.value)} placeholder="เช่น คุณแม่" required />
      </div>
      <div className="form-actions">
        <button className="btn primary">ส่งคำขอติดตาม</button>
      </div>
    </form>
  );
}
