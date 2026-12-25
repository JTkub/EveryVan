import { useState } from "react";
import { useVan } from "../../context/VanContext";

export function useTopbarController() {
  const { currentUser, notifications, markNotificationsAsRead } = useVan();
  const [notificationOpen, setNotificationOpen] = useState(false);
  const unread = notifications.filter((n) => !n.isRead).length;
  const toggleNotifications = () => {
    const opening = !notificationOpen;
    setNotificationOpen(opening);
    if (opening && unread > 0) markNotificationsAsRead();
  };

  return {
    currentUser,
    notifications,
    notificationOpen,
    unread,
    toggleNotifications,
  };
}

export type TopbarController = ReturnType<typeof useTopbarController>;
