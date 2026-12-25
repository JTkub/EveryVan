import { useVan } from "../../context/VanContext";
import { AuthView } from "../auth/AuthView";
import { DashboardContent } from "./DashboardContent";

export function Dashboard() {
  const { currentUser } = useVan();
  return currentUser ? <DashboardContent /> : <AuthView />;
}
