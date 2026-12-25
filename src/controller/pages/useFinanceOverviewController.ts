import { useVan } from "../../context/VanContext";

export function useFinanceOverviewController() {
  const { transactions } = useVan();
  const success = transactions.filter(
    (transaction) => transaction.status === "Success",
  );
  const revenue = success.reduce(
    (sum, transaction) => sum + transaction.amount,
    0,
  );
  const pending = transactions.filter(
    (transaction) => transaction.status === "Pending",
  );

  return { transactions, success, revenue, pending };
}
