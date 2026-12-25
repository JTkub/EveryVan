import { ArrowRight } from "lucide-react";
import { PasswordField } from "./PasswordField";
import { RegisterFields } from "./RegisterFields";
import type { AuthController } from "../../controller/pages/useAuthController";

export function AuthForm({ auth }: { auth: AuthController }) {
  const { mode, username, setUsername, busy, submit } = auth;
  return (
    <form onSubmit={submit} className="auth-form">
      {mode === "register" && <RegisterFields auth={auth} />}
      <div className="field">
        <label>ชื่อผู้ใช้งาน</label>
        <input
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="กรอกชื่อผู้ใช้ของคุณ"
          autoComplete="username"
          required
        />
      </div>
      <PasswordField auth={auth} />
      <button className="btn primary auth-submit" disabled={busy}>
        {busy
          ? "กำลังดำเนินการ..."
          : mode === "login"
            ? "เข้าสู่ระบบ"
            : "สร้างบัญชี"}{" "}
        <ArrowRight size={16} />
      </button>
    </form>
  );
}
