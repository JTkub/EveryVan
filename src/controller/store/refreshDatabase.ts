import { api } from "../../services/api";
import type { VanState } from "./VanStore";

/** โหลดข้อมูลจาก API มาใส่ state กลางใหม่ */
export const refreshDatabaseAction =
  ({
    currentUser,
    setVans,
    setBookings,
    setTransactions,
    setDrivers,
    setNotifications,
  }: VanState) =>
  async (role = currentUser?.role) => {
    try {
      const [v, d] = await Promise.all([api.vans.list(), api.drivers.list()]);
      const [b, t, n] = await Promise.all([
        role ? api.bookings.list() : Promise.resolve([]),
        role && ["accountant", "staff", "dispatcher", "admin"].includes(role)
          ? api.transactions.list()
          : Promise.resolve([]),
        role ? api.notifications.list().catch(() => []) : Promise.resolve([]),
      ]);

      setVans(v);
      setBookings(b);
      setTransactions(t);
      setDrivers(d);
      if (n.length)
        setNotifications(
          n.map((item: any) => ({
            id: String(item.notification_id),
            message: item.message,
            type:
              item.notification_type === "departure"
                ? "departure"
                : item.notification_type === "incident"
                  ? "accident"
                  : item.notification_type === "schedule_change"
                    ? "schedule_change"
                    : "payment_status",
            timestamp: new Date(item.created_at).toLocaleTimeString("th-TH", {
              hour: "2-digit",
              minute: "2-digit",
            }),
            isRead: item.is_read,
          })),
        );
    } catch (err) {
      console.error("Failed to sync API database states", err);
    }
  };
