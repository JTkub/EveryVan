import { useEffect } from "react";
import { api } from "../../services/api";
import { loadLocalNotifications } from "../../utils/notification/loadLocalNotifications";
import { OTP_VERIFIED_SESSION_KEY } from "./otpSessionKey";
import type { VanState, VanStore } from "./VanStore";

/** เปิดเว็บครั้งแรก: คืน session เดิม หรือรอ OTP ถ้ายังไม่ยืนยัน */
export function useRestoreSession(
  { setToken, setCurrentUser, setNotifications, setPendingOtpUser }: VanState,
  refreshDatabase: VanStore["refreshDatabase"],
) {
  useEffect(() => {
    const checkSession = async () => {
      const session = await api.auth.getSession();
      if (session) {
        setToken(session.token);
        if (sessionStorage.getItem(OTP_VERIFIED_SESSION_KEY) === session.token) {
          setCurrentUser(session.user);
          setNotifications(loadLocalNotifications(session.user.username));
          await refreshDatabase(session.user.role);
        } else {
          setPendingOtpUser(session.user);
          await refreshDatabase();
        }
      } else {
        sessionStorage.removeItem(OTP_VERIFIED_SESSION_KEY);
        await refreshDatabase();
      }
    };
    checkSession().catch(() => refreshDatabase());
    // oxlint-disable-next-line react-hooks/exhaustive-deps -- runs once when the site opens.
  }, []);
}
