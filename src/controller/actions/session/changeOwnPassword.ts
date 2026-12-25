import { api } from "../../../services/api";
import type { VanStore } from "../../store/VanStore";

export const changeOwnPasswordAction =
  ({ addNotification }: VanStore) =>
  async (
    currentPassword: string,
    newPassword: string,
  ) => {
    await api.auth.changePassword(currentPassword, newPassword);
    addNotification("เปลี่ยนรหัสผ่านเรียบร้อยแล้ว", "payment_status");
  };
