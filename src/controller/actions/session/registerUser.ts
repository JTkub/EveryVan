import { api } from "../../../services/api";
import type { SessionUser, UserProfile } from "../../../types/domain";
import type { VanStore } from "../../store/VanStore";

export const registerUserAction =
  ({ addNotification }: VanStore) =>
  async (
    username: string,
    password: string,
    role: SessionUser["role"],
    profile: UserProfile,
  ) => {
    await api.auth.register({ username, password, role, profile });
    addNotification(
      `สมัครสมาชิกบัญชีผู้ใช้ใหม่สำเร็จ! กรุณาเข้าสู่ระบบ`,
      "payment_status",
    );
  };
