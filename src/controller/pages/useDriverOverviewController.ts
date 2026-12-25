import { useVan } from "../../context/VanContext";
import { findOwnDriver } from "../../utils/driver/findOwnDriver";

export function useDriverOverviewController() {
  const { currentUser, drivers, vans, bookings } = useVan();
  const driver = findOwnDriver(drivers, currentUser);
  const assigned = vans.filter((van) => !driver || van.driverId === driver.id);
  const activeTrips = assigned.filter((van) => van.status !== "Completed");
  const passengerBookings = bookings.filter(
    (booking) =>
      assigned.some((van) => van.id === booking.vanId) &&
      booking.status !== "Cancelled",
  );
  const nextTrip = activeTrips[0];

  return { currentUser, activeTrips, passengerBookings, nextTrip };
}
