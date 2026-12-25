import { Bell } from "lucide-react";
import { NotificationPopover } from "./NotificationPopover";
import type { TopbarController } from "../../controller/pages/useTopbarController";

export function NotificationMenu({ topbar }: { topbar: TopbarController }) {
  const { notifications, notificationOpen, unread, toggleNotifications } = topbar;
  return (
    <div className="notification-wrap">
      <button
        className="notification-button"
        aria-label="การแจ้งเตือน"
        aria-expanded={notificationOpen}
        onClick={toggleNotifications}
      >
        <Bell size={19} />
        {unread > 0 && <span>{unread > 99 ? "99+" : unread}</span>}
      </button>
      {notificationOpen && <NotificationPopover notifications={notifications} />}
    </div>
  );
}
