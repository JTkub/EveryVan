import { UsersRound } from "lucide-react";
import { useVan } from "../../context/VanContext";
import { menuItemsFor } from "../../utils/navigation/menuItemsFor";
import type { NavKey } from "../../types/navigation";

export function useSidebarController() {
  const { currentUser, logout, bookings } = useVan();
  const role = currentUser?.role;
  const ticketCount = bookings.filter(
    (booking) =>
      booking.passengerPhone === currentUser?.profile.phone &&
      booking.status !== "Cancelled",
  ).length;
  const items = [
    ...menuItemsFor(role),
    { key: "followers" as NavKey, icon: UsersRound, label: "ผู้ติดตามการเดินทาง" },
  ];

  return { logout, ticketCount, items };
}
