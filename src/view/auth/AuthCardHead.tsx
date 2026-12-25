import type { AuthController } from "../../controller/pages/useAuthController";

export function AuthCardHead({ auth }: { auth: AuthController }) {
  const { pendingOtpUser, mode } = auth;
  return (
    <div className="auth-card-head">
      <p className="eyebrow accent">{pendingOtpUser ? "OTP VERIFICATION" : "WELCOME BACK"}</p>
      <h2>{pendingOtpUser ? "กรอกรหัส OTP" : mode === "login" ? "เข้าสู่ระบบ" : "สร้างบัญชีใหม่"}</h2>
      <p className="muted">
        {pendingOtpUser
          ? "กรุณากรอกรหัสตัวเลข 6 หลักเพื่อเข้าสู่ระบบ"
          : mode === "login"
          ? "เข้าสู่ EveryVan เพื่อจัดการการเดินทางของคุณ"
          : "สมัครสมาชิกเพื่อเริ่มจองตั๋วรถตู้"}
      </p>
    </div>
  );
}
