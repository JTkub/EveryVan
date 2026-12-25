import type { AuthController } from "../../controller/pages/useAuthController";

export function AuthTabs({ auth }: { auth: AuthController }) {
  const { mode, setMode, setError, setSuccess } = auth;
  return (
    <div className="auth-tabs">
      <button
        type="button"
        className={mode === "login" ? "active" : ""}
        onClick={() => {
          setMode("login");
          setError("");
          setSuccess("");
        }}
      >
        เข้าสู่ระบบ
      </button>
      <button
        type="button"
        className={mode === "register" ? "active" : ""}
        onClick={() => {
          setMode("register");
          setError("");
          setSuccess("");
        }}
      >
        สมัครสมาชิก
      </button>
    </div>
  );
}
