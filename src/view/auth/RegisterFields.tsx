import { IdentityFields } from "./IdentityFields";
import type { AuthController } from "../../controller/pages/useAuthController";

export function RegisterFields({ auth }: { auth: AuthController }) {
  const { name, setName, phone, setPhone, email, setEmail, dob, setDob } = auth;
  return (
    <>
      <div className="field">
        <label>ชื่อ-นามสกุล</label>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          autoComplete="name"
          required
        />
      </div>
      <div className="auth-two">
        <div className="field">
          <label>เบอร์โทรศัพท์</label>
          <input
            type="tel"
            value={phone}
            onChange={(e) =>
              setPhone(e.target.value.replace(/\D/g, ""))
            }
            autoComplete="tel"
            minLength={9}
            maxLength={10}
            required
          />
        </div>
        <div className="field">
          <label>วันเกิด</label>
        <input
          type="date"
          max={new Intl.DateTimeFormat("en-CA", {
            timeZone: "Asia/Bangkok",
          }).format(new Date())}
          value={dob}
            onChange={(e) => setDob(e.target.value)}
            required
          />
        </div>
      </div>
      <div className="field">
        <label>อีเมล</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          autoComplete="email"
          required
        />
      </div>
      <IdentityFields auth={auth} />
    </>
  );
}
