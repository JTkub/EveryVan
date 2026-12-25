import { bangkokDate } from "./bangkokDate";
import { bangkokTime } from "./bangkokTime";
import type { Booking } from "../../../types/domain";

export const mapBooking = (b: any): Booking => ({
    id: String(b.booking_id ?? b.id),
    vanId: String(b.trip_id ?? b.vanId),
    passengerName: b.passenger_name ?? b.passengerName ?? "",
    passengerPhone: b.phone ?? b.passengerPhone ?? "",
    seatNo: Number(b.seat_number ?? b.seatNo),
    boardingPoint: b.boarding_point ?? b.boardingPoint ?? "",
    dropOffPoint: b.alighting_point ?? b.dropOffPoint ?? "",
    date: b.departure_time
        ? bangkokDate(new Date(b.departure_time))
        : b.date || "",
    timeSlot: b.departure_time
        ? bangkokTime(new Date(b.departure_time))
        : b.timeSlot || "",
    status: ({
        pending: "Pending Payment",
        paid: "Paid",
        boarded: "Boarded",
        alighted: "Alighted",
        completed: "Completed",
        cancelled: "Cancelled",
    } as any)[b.booking_status] ||
        b.status ||
        "Pending Payment",
    createdAt: Date.parse(b.booking_datetime || "") || Date.now(),
    unpaidExpiresAt: Date.parse(b.expires_at || "") || Date.now() + 300000,
    checkedInAt: b.scanned_at ? Date.parse(b.scanned_at) : undefined,
    ticketId: b.ticket_id ? Number(b.ticket_id) : undefined,
    qrCode: b.qr_code,
    receiptNo: b.receipt_no ?? b.receiptNo,
    amount: b.amount ? Number(b.amount) : undefined,
    origin: b.origin,
    destination: b.destination,
    plateNo: b.license_plate ?? b.plateNo,
    driverId: b.driver_id !== undefined
        ? String(b.driver_id)
        : b.driverId !== undefined
            ? String(b.driverId)
            : undefined,
    driverName: b.driver_name ?? b.driverName,
    driverPhoto: b.driver_photo ?? b.driverPhoto,
});
