import { request } from "../../http/request";
import { mapBooking } from "../../mappers/mapBooking";

export const payBooking = (id: string) => request<{
    booking: any;
}>(`/bookings/${id}/pay`, {
    method: "POST",
    body: "{}",
}).then((r) => mapBooking(r.booking));
