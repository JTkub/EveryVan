import { request } from "../../http/request";
import { mapBooking } from "../../mappers/mapBooking";

export const boardBooking = (id: string) => request<{
    booking: any;
}>(`/bookings/${id}/board`, {
    method: "POST",
    body: "{}",
}).then((r) => mapBooking(r.booking));
