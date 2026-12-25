import { Bell } from "lucide-react";
import type { SystemNotification } from "../../types/domain";

export function NotificationPopover({
  notifications,
}: {
  notifications: SystemNotification[];
}) {
  return (
    <div
      className="notification-popover"
      role="dialog"
      aria-label="รายการแจ้งเตือน"
    >
      <div className="notification-head">
        <strong>การแจ้งเตือน</strong>
        <small>{notifications.length} รายการ</small>
      </div>
      <div className="notification-list">
        {notifications.slice(0, 8).map((notification) => (
          <div
            className={`notification-item ${notification.type}`}
            key={notification.id}
          >
            <i />
            <div>
              <p>{notification.message}</p>
              <small>{notification.timestamp}</small>
            </div>
          </div>
        ))}
        {notifications.length === 0 && (
          <div className="notification-empty">
            <Bell size={23} />
            <span>ยังไม่มีการแจ้งเตือน</span>
          </div>
        )}
      </div>
    </div>
  );
}
