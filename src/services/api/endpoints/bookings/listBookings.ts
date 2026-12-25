import { request } from "../../http/request";
import { mapBooking } from "../../mappers/mapBooking";

export const listBookings = () => request<{
    bookings: any[];
}>("/bookings").then((r) => r.bookings.map(mapBooking));
