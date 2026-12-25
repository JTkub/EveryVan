import { ShieldCheck } from "lucide-react";
import type { PasswordController } from "../../controller/pages/usePasswordController";

export function PasswordForm({ passwordChange }: { passwordChange: PasswordController }) {
  const {
    passwordForm,
    setPasswordForm,
    passwordBusy,
    passwordError,
    passwordSaved,
    submitPassword,
  } = passwordChange;
  return (
    <form
      className="card-panel profile-password-form"
      onSubmit={submitPassword}
    >
      <div className="password-card-head">
        <div className="panel-icon">
          <ShieldCheck size={20} />
        </div>
        <div>
          <h3>เปลี่ยนรหัสผ่าน</h3>
          <p className="muted">
            ใช้ได้กับทุกบทบาท และระบบจะออกจากระบบในอุปกรณ์อื่นเพื่อความปลอดภัย
          </p>
        </div>
      </div>
      {passwordError && (
        <div className="profile-alert alert error">{passwordError}</div>
      )}
      {passwordSaved && (
        <div className="profile-alert alert success">
          เปลี่ยนรหัสผ่านเรียบร้อยแล้ว
        </div>
      )}
      <div className="password-form-grid">
        <div className="field">
          <label>รหัสผ่านปัจจุบัน</label>
          <input
            type="password"
            value={passwordForm.currentPassword}
            onChange={(e) =>
              setPasswordForm({
                ...passwordForm,
                currentPassword: e.target.value,
              })
            }
            autoComplete="current-password"
            required
          />
        </div>
        <div className="field">
          <label>รหัสผ่านใหม่</label>
          <input
            type="password"
            value={passwordForm.newPassword}
            onChange={(e) =>
              setPasswordForm({
                ...passwordForm,
                newPassword: e.target.value,
              })
            }
            autoComplete="new-password"
            minLength={8}
            required
          />
        </div>
        <div className="field">
          <label>ยืนยันรหัสผ่านใหม่</label>
          <input
            type="password"
            value={passwordForm.confirmPassword}
            onChange={(e) =>
              setPasswordForm({
                ...passwordForm,
                confirmPassword: e.target.value,
              })
            }
            autoComplete="new-password"
            minLength={8}
            required
          />
        </div>
      </div>
      <div className="form-actions">
        <span className="muted">อย่างน้อย 8 ตัวอักษร</span>
        <button className="btn primary" type="submit" disabled={passwordBusy}>
          {passwordBusy ? "กำลังเปลี่ยน..." : "เปลี่ยนรหัสผ่าน"}
        </button>
      </div>
    </form>
  );
}
