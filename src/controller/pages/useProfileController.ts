import { useState } from "react";
import { useVan } from "../../context/VanContext";

/** ฟอร์มข้อมูลส่วนตัว */
export function useProfileController() {
  const { currentUser, updateUserProfile } = useVan();
  const [form, setForm] = useState(currentUser?.profile);
  const [saved, setSaved] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form) return;
    setError("");
    setBusy(true);
    try {
      await updateUserProfile(form);
      setSaved(true);
      setTimeout(() => setSaved(false), 2500);
    } catch (err) {
      setError(err instanceof Error ? err.message : "บันทึกข้อมูลไม่สำเร็จ");
    } finally {
      setBusy(false);
    }
  };

  return { currentUser, form, setForm, saved, busy, error, submit };
}

export type ProfileController = ReturnType<typeof useProfileController>;
