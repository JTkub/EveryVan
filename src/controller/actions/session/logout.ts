import { api } from "../../../services/api";
import { OTP_VERIFIED_SESSION_KEY } from "../../store/otpSessionKey";
import type { VanStore } from "../../store/VanStore";

export const logoutAction =
  ({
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
    setToken(null);
    setCurrentUser(null);
    setPendingOtpUser(null);
    setVans([]);
    setDrivers([]);
    setBookings([]);
    setTransactions([]);
    setNotifications([]);
  };
