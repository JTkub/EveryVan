import { useEffect } from "react";
import { notificationKey } from "../../utils/notification/notificationKey";
import type { VanState } from "./VanStore";

/** เก็บแจ้งเตือนของผู้ใช้ปัจจุบันไว้ใน localStorage */
export function useNotificationSync({ currentUser, notifications }: VanState) {
  useEffect(() => {
    if (currentUser) {
      localStorage.setItem(
        notificationKey(currentUser.username),
        JSON.stringify(notifications),
      );
    }
  }, [currentUser, notifications]);
}
