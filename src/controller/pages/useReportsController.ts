import { useVan } from "../../context/VanContext";
import { bangkokDateInput } from "../../utils/date";

export function useReportsController() {
  const { transactions } = useVan();
  const success = transactions.filter((t) => t.status === "Success");
  const revenue = success.reduce((sum, t) => sum + t.amount, 0);
  const today = bangkokDateInput();
  const todayRevenue = success
    .filter((t) => t.date === today)
    .reduce((sum, t) => sum + t.amount, 0);

  return { transactions, success, revenue, today, todayRevenue };
}
