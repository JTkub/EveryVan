import type { AuthController } from "../../controller/pages/useAuthController";

/** เลือกเอกสารยืนยันตัวตน: เลขบัตรประชาชนหรือ Passport */
export function IdentityFields({ auth }: { auth: AuthController }) {
  const {
    thaiId,
    setThaiId,
    passportNo,
    setPassportNo,
    identityType,
    setIdentityType,
  } = auth;
  return (
    <>
      <div className="field">
        <label>เอกสารยืนยันตัวตน</label>
        <select value={identityType} onChange={(e) => setIdentityType(e.target.value as "thaiId" | "passport")}>
          <option value="thaiId">เลขบัตรประชาชน 13 หลัก</option>
          <option value="passport">Passport</option>
        </select>
      </div>
      {identityType === "thaiId" ? (
        <div className="field">
          <label>เลขบัตรประชาชน 13 หลัก</label>
          <input inputMode="numeric" pattern="[0-9]{13}" value={thaiId} onChange={(e) => setThaiId(e.target.value.replace(/\D/g, ""))} maxLength={13} required />
        </div>
      ) : (
        <div className="field">
          <label>เลข Passport</label>
          <input value={passportNo} onChange={(e) => setPassportNo(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, ""))} maxLength={30} placeholder="เช่น AB1234567" required />
        </div>
      )}
    </>
  );
}
