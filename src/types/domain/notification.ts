export interface SystemNotification {
  id: string;
  message: string;
  type: "departure" | "schedule_change" | "accident" | "payment_status";
  timestamp: string;
  isRead: boolean;
}
