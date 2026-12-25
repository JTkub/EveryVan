import { request } from "../../http/request";
import { mapBooking } from "../../mappers/mapBooking";

export const alightBooking = (id: string) => request<{
    booking: any;
}>(`/bookings/${id}/alight`, {
    method: "POST",
    body: "{}",
}).then((r) => mapBooking(r.booking));
