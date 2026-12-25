import type { SystemNotification } from "../../types/domain";

export const welcomeNotification = (): SystemNotification => ({
  id: "notif-welcome",
  message: "ยินดีต้อนรับสู่ EveryVan ระบบจองตั๋วรถตู้สำหรับทุกการเดินทาง",
  type: "payment_status",
  timestamp: new Date().toLocaleTimeString("th-TH", {
    hour: "2-digit",
    minute: "2-digit",
  }),
  isRead: false,
});
