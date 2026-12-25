import { Eye, EyeOff } from "lucide-react";
import type { AuthController } from "../../controller/pages/useAuthController";

export function PasswordField({ auth }: { auth: AuthController }) {
  const { mode, password, setPassword, showPass, setShowPass } = auth;
  return (
    <div className="field">
      <label>รหัสผ่าน</label>
      <div className="password-input">
        <input
          type={showPass ? "text" : "password"}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="••••••••"
          autoComplete={
            mode === "login" ? "current-password" : "new-password"
          }
          minLength={mode === "login" ? undefined : 8}
          required
        />
        <button
          type="button"
          aria-label={showPass ? "ซ่อนรหัสผ่าน" : "แสดงรหัสผ่าน"}
          onClick={() => setShowPass(!showPass)}
        >
          {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
        </button>
      </div>
    </div>
  );
}
