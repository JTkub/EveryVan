import { useVan } from "../../context/VanContext";
import { bangkokDateInput } from "../../utils/date";

export function useAdminOverviewController() {
  const { vans, bookings, transactions } = useVan();
  const revenue = transactions
    .filter((t) => t.status === "Success")
    .reduce((s, t) => s + t.amount, 0);
  const todayBookings = bookings.filter(
    (booking) => booking.date === bangkokDateInput(),
  ).length;

  return { vans, revenue, todayBookings };
}
