import { request } from "../../http/request";
import { listDrivers } from "./listDrivers";

export const submitReview = (id: string, bookingId: string, rating: number, comment: string) => request(`/drivers/${id}/reviews`, {
    method: "POST",
    body: JSON.stringify({ booking_id: Number(bookingId), rating, comment }),
}).then(() => listDrivers().then((drivers) => drivers.find((driver) => driver.id === id)));
