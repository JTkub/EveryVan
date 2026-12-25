import { useState } from "react";
import { useVan } from "../../context/VanContext";

/** ฟอร์มเปลี่ยนรหัสผ่าน */
export function usePasswordController() {
  const { changeOwnPassword } = useVan();
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [passwordBusy, setPasswordBusy] = useState(false);
  const [passwordError, setPasswordError] = useState("");
  const [passwordSaved, setPasswordSaved] = useState(false);
  const submitPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordError("");
    setPasswordSaved(false);
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      setPasswordError("ยืนยันรหัสผ่านใหม่ไม่ตรงกัน");
      return;
    }
    setPasswordBusy(true);
    try {
      await changeOwnPassword(
        passwordForm.currentPassword,
        passwordForm.newPassword,
      );
      setPasswordForm({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });
      setPasswordSaved(true);
      setTimeout(() => setPasswordSaved(false), 2500);
    } catch (err) {
      setPasswordError(
        err instanceof Error ? err.message : "เปลี่ยนรหัสผ่านไม่สำเร็จ",
      );
    } finally {
      setPasswordBusy(false);
    }
  };

  return {
    passwordForm,
    setPasswordForm,
    passwordBusy,
    passwordError,
    passwordSaved,
    submitPassword,
  };
}

export type PasswordController = ReturnType<typeof usePasswordController>;
