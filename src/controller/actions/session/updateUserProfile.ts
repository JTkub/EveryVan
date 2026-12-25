import { api } from "../../../services/api";
import type { UserProfile } from "../../../types/domain";
import type { VanStore } from "../../store/VanStore";

export const updateUserProfileAction =
  ({ currentUser, setCurrentUser, addNotification }: VanStore) =>
  async (updatedProfile: UserProfile) => {
    if (!currentUser) return;
    const res = await api.auth.updateProfile(
      currentUser.username,
      updatedProfile,
    );
    setCurrentUser((prev) => (prev ? { ...prev, profile: res } : null));
    addNotification("ปรับปรุงข้อมูลส่วนตัวเรียบร้อยแล้ว", "payment_status");
  };
