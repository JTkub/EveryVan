import {
  loadLocalNotifications,
} from "../../../utils/notification/loadLocalNotifications";
import { OTP_VERIFIED_SESSION_KEY } from "../../store/otpSessionKey";
import type { VanStore } from "../../store/VanStore";

export const verifyOtpAction =
  ({
    pendingOtpUser,
    token,
    setCurrentUser,
    setNotifications,
    setPendingOtpUser,
    refreshDatabase,
  }: VanStore) =>
  async (code: string) => {
    if (!pendingOtpUser || !token) throw new Error("ไม่พบรายการยืนยัน OTP กรุณาเข้าสู่ระบบอีกครั้ง");
    // Presentation-only OTP: any six ASCII digits are accepted; no SMS is sent.
    if (!/^[0-9]{6}$/.test(code)) throw new Error("กรุณากรอกรหัส OTP เป็นตัวเลข 6 หลักเท่านั้น");
    sessionStorage.setItem(OTP_VERIFIED_SESSION_KEY, token);
    setCurrentUser(pendingOtpUser);
    setNotifications(loadLocalNotifications(pendingOtpUser.username));
    setPendingOtpUser(null);
    await refreshDatabase(pendingOtpUser.role);
  };
