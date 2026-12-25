import { useState } from "react";
import { useVan } from "../../context/VanContext";

/** หน้าเข้าสู่ระบบ สมัครสมาชิก และ OTP */
export function useAuthController() {
  const { login, registerUser, pendingOtpUser, verifyOtp, cancelOtp } = useVan();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [dob, setDob] = useState("");
  const [thaiId, setThaiId] = useState("");
  const [passportNo, setPassportNo] = useState("");
  const [identityType, setIdentityType] = useState<"thaiId" | "passport">("thaiId");
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [busy, setBusy] = useState(false);
  const [otp, setOtp] = useState("");
  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setBusy(true);
    try {
      if (mode === "login") {
        await login(username, password);
        setPassword("");
        setOtp("");
      }
      else {
        await registerUser(username, password, "passenger", {
          name,
          phone,
          email,
          dob,
          thaiId: identityType === "thaiId" ? thaiId : "",
          passportNo: identityType === "passport" ? passportNo : "",
        });
        setMode("login");
        setSuccess("สมัครสมาชิกสำเร็จ กรุณาเข้าสู่ระบบด้วยบัญชีใหม่");
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "ดำเนินการไม่สำเร็จ");
    } finally {
      setBusy(false);
    }
  };
  const submitOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (busy) return;
    setError("");
    setBusy(true);
    try {
      await verifyOtp(otp);
    } catch (err) {
      setError(err instanceof Error ? err.message : "ยืนยัน OTP ไม่สำเร็จ");
    } finally {
      setBusy(false);
    }
  };
  const backToLogin = async () => {
    setBusy(true);
    setError("");
    try {
      await cancelOtp();
      setOtp("");
      setPassword("");
      setSuccess("");
    } catch (err) {
      setError(err instanceof Error ? err.message : "กลับไปหน้าเข้าสู่ระบบไม่สำเร็จ");
    } finally {
      setBusy(false);
    }
  };

  return {
    login,
    pendingOtpUser,
    mode,
    setMode,
    username,
    setUsername,
    password,
    setPassword,
    name,
    setName,
    phone,
    setPhone,
    email,
    setEmail,
    dob,
    setDob,
    thaiId,
    setThaiId,
    passportNo,
    setPassportNo,
    identityType,
    setIdentityType,
    showPass,
    setShowPass,
    error,
    setError,
    success,
    setSuccess,
    busy,
    otp,
    setOtp,
    submit,
    submitOtp,
    backToLogin,
  };
}

export type AuthController = ReturnType<typeof useAuthController>;
