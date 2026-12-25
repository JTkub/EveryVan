import { Check } from "lucide-react";
import { bangkokDateInput } from "../../utils/date";
import { roleLabel } from "../../utils/role";
import type { ProfileController } from "../../controller/pages/useProfileController";
import type { UserProfile } from "../../types/domain";

export function ProfileForm({
  profile,
  form,
}: {
  profile: ProfileController;
  form: UserProfile;
}) {
  const { currentUser, setForm, saved, busy, error, submit } = profile;
  return (
    <form className="card-panel profile-form" onSubmit={submit}>
      <div className="profile-cover">
        <div className="avatar large">{form.name.slice(0, 1)}</div>
        <div>
          <h3>{form.name}</h3>
          <p className="muted">
            {currentUser?.username} ·{" "}
            {roleLabel[currentUser?.role || "passenger"]}
          </p>
        </div>
      </div>
      {error && <div className="profile-alert alert error">{error}</div>}
      <div className="form-grid">
        <div className="field">
          <label>ชื่อ-นามสกุล</label>
          <input
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            autoComplete="name"
            required
          />
        </div>
        <div className="field">
          <label>เบอร์โทรศัพท์</label>
          <input
            type="tel"
            value={form.phone}
            onChange={(e) =>
              setForm({ ...form, phone: e.target.value.replace(/\D/g, "") })
            }
            autoComplete="tel"
            minLength={9}
            maxLength={10}
            required
          />
        </div>
        <div className="field">
          <label>อีเมล</label>
          <input
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            autoComplete="email"
            required
          />
        </div>
        <div className="field">
          <label>วันเกิด</label>
          <input
            type="date"
            max={bangkokDateInput()}
            value={form.dob}
            onChange={(e) => setForm({ ...form, dob: e.target.value })}
          />
        </div>
        {currentUser?.role === "passenger" && (
          <div className="field">
            <label>เลขบัตรประชาชน 13 หลัก</label>
            <input
              inputMode="numeric"
              pattern="[0-9]{13}"
              value={form.thaiId}
              onChange={(e) =>
                setForm({
                  ...form,
                  thaiId: e.target.value.replace(/\D/g, ""),
                })
              }
              maxLength={13}
              required
            />
          </div>
        )}
      </div>
      <div className="form-actions">
        {saved && (
          <span className="saved">
            <Check size={15} /> บันทึกข้อมูลแล้ว
          </span>
        )}
        <button className="btn primary" type="submit" disabled={busy}>
          {busy ? "กำลังบันทึก..." : "บันทึกการเปลี่ยนแปลง"}
        </button>
      </div>
    </form>
  );
}
