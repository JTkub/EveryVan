import type { SystemNotification } from "../../../types/domain";
import type { VanState } from "../../store/VanStore";

export const addNotificationAction =
  ({ setNotifications }: VanState) =>
  (
    message: string,
    type: SystemNotification["type"],
  ) => {
    const newNotif: SystemNotification = {
      id: "notif-" + Math.random().toString(36).substr(2, 9),
      message,
      type,
      timestamp: new Date().toLocaleTimeString("th-TH", {
        hour: "2-digit",
        minute: "2-digit",
      }),
      isRead: false,
    };
    setNotifications((prev) => [newNotif, ...prev]);
  };
