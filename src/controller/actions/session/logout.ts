import { api } from "../../../services/api";
import { OTP_VERIFIED_SESSION_KEY } from "../../store/otpSessionKey";
import { notificationKey } from "../../../utils/notification/notificationKey";
import type { VanStore } from "../../store/VanStore";

export const logoutAction =
  ({
    currentUser,
    setToken,
    setCurrentUser,
    setPendingOtpUser,
    setVans,
    setDrivers,
    setBookings,
    setTransactions,
    setNotifications,
  }: VanStore) =>
  async () => {
    await api.auth.logout();
    sessionStorage.removeItem(OTP_VERIFIED_SESSION_KEY);
    // ไม่ทิ้งแจ้งเตือนของผู้ใช้ไว้ในเครื่องที่ใช้ร่วมกัน
    if (currentUser) localStorage.removeItem(notificationKey(currentUser.username));
    setToken(null);
    setCurrentUser(null);
    setPendingOtpUser(null);
    setVans([]);
    setDrivers([]);
    setBookings([]);
    setTransactions([]);
    setNotifications([]);
  };
