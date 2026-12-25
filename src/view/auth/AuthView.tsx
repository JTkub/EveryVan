import { Smartphone } from "lucide-react";
import { useAuthController } from "../../controller/pages/useAuthController";
import { AuthCardHead } from "./AuthCardHead";
import { AuthForm } from "./AuthForm";
import { AuthTabs } from "./AuthTabs";
import { AuthVisual } from "./AuthVisual";
import { OtpForm } from "./OtpForm";

export function AuthView() {
  const auth = useAuthController();
  const { pendingOtpUser, error, success } = auth;
  return (
    <div className="auth-shell">
      <AuthVisual />
      <div className="auth-form-wrap">
        <div className={`auth-card${pendingOtpUser ? " otp-card" : ""}`}>
          {pendingOtpUser && <div className="otp-icon"><Smartphone size={28} /></div>}
          <AuthCardHead auth={auth} />
          {!pendingOtpUser && <AuthTabs auth={auth} />}
          {error && (
            <div className="auth-error" role="alert">
              {error}
            </div>
          )}
          {success && (
            <div className="auth-success" role="status">
              {success}
            </div>
          )}
          {pendingOtpUser ? <OtpForm auth={auth} /> : <AuthForm auth={auth} />}
        </div>
        <p className="auth-footer">
          © {new Date().getFullYear()} EveryVan · ระบบจองรถตู้ที่คุณไว้ใจ
        </p>
      </div>
    </div>
  );
}
