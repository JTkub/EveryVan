import { api } from "../../../services/api";
import type { VanStore } from "../../store/VanStore";

export const markNotificationsAsReadAction =
  ({ setNotifications }: VanStore) =>
  () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
    api.notifications.markRead().catch(() => undefined);
  };
