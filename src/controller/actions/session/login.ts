import { api } from "../../../services/api";
import { OTP_VERIFIED_SESSION_KEY } from "../../store/otpSessionKey";
import type { VanStore } from "../../store/VanStore";

export const loginAction =
  ({ setToken, setPendingOtpUser }: VanStore) =>
  async (username: string, password: string) => {
    const res = await api.auth.login(username, password);
    sessionStorage.removeItem(OTP_VERIFIED_SESSION_KEY);
    setToken(res.token);
    setPendingOtpUser(res.user);
  };
