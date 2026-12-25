import { useVan } from "../../context/VanContext";

export function useDriverOverviewController() {
  const { currentUser, drivers, vans, bookings } = useVan();
  const driver = drivers.find(
    (item) =>
      item.phone === currentUser?.profile.phone ||
      item.name === currentUser?.profile.name,
  );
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
