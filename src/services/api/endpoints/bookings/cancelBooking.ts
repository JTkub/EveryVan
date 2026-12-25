import { request } from "../../http/request";
import { mapBooking } from "../../mappers/mapBooking";

export const cancelBooking = (id: string) => request<{
    booking: any;
}>(`/bookings/${id}/cancel`, {
    method: "POST",
    body: "{}",
}).then((r) => mapBooking(r.booking));
