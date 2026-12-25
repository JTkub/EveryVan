import { ArrowRight } from "lucide-react";
import type { AuthController } from "../../controller/pages/useAuthController";

export function OtpForm({ auth }: { auth: AuthController }) {
  const { busy, otp, setOtp, submitOtp, backToLogin } = auth;
  return (
    <form onSubmit={submitOtp} className="auth-form">
      <div className="field">
        <label htmlFor="otp-code">รหัส OTP 6 หลัก</label>
        <input
          id="otp-code"
          className="otp-input"
          type="text"
          inputMode="numeric"
          autoComplete="one-time-code"
          autoFocus
          pattern="[0-9]{6}"
          minLength={6}
          maxLength={6}
          value={otp}
          onChange={(e) => setOtp(e.target.value.replace(/[^0-9]/g, "").slice(0, 6))}
          placeholder="กรอกรหัส 6 หลัก"
          disabled={busy}
          required
        />
      </div>
      <button className="btn primary auth-submit" disabled={busy || otp.length !== 6}>
        {busy ? "กำลังยืนยัน..." : "ยืนยันและเข้าสู่ระบบ"} <ArrowRight size={16} />
      </button>
      <button type="button" className="text-button otp-cancel" disabled={busy} onClick={() => void backToLogin()}>
        กลับไปหน้าเข้าสู่ระบบ
      </button>
    </form>
  );
}
