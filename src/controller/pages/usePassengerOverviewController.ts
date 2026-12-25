import { useVan } from "../../context/VanContext";

export function usePassengerOverviewController() {
  const { currentUser, vans, bookings } = useVan();
  const upcoming = vans.filter((v) => v.status === "Waiting").slice(0, 3);
  const myBookings = bookings.filter(
    (b) =>
      b.passengerPhone === currentUser?.profile.phone &&
      b.status !== "Cancelled",
  );

  return { currentUser, vans, upcoming, myBookings };
}
