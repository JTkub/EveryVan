import { request } from "../../http/request";
import { mapBooking } from "../../mappers/mapBooking";

export const createBooking = (vanId: string, seatNo: number, boardingPoint: string, dropOffPoint: string, date: string) => request<{
    booking: any;
}>("/bookings", {
    method: "POST",
    body: JSON.stringify({
        trip_id: Number(vanId),
        seat_number: String(seatNo),
        boarding_point: boardingPoint,
        alighting_point: dropOffPoint,
        date,
        amount: 220,
    }),
}).then((r) => mapBooking(r.booking));
