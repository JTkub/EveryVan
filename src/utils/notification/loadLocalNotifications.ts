import { notificationKey } from "./notificationKey";
import { welcomeNotification } from "./welcomeNotification";
import type { SystemNotification } from "../../types/domain";

export const loadLocalNotifications = (username: string): SystemNotification[] => {
  const saved = localStorage.getItem(notificationKey(username));
  if (!saved) return [welcomeNotification()];
  try {
    return JSON.parse(saved) as SystemNotification[];
  } catch {
    return [welcomeNotification()];
  }
};
