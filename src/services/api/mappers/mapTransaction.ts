import { bangkokDate } from "./bangkokDate";
import { bangkokTime } from "./bangkokTime";
import type { Transaction } from "../../../types/domain";

export const mapTransaction = (t: any): Transaction => ({
    id: String(t.payment_id),
    bookingId: String(t.booking_id),
    passengerName: t.passenger_name || "-",
    amount: Number(t.amount),
    status: t.payment_status === "success"
        ? "Success"
        : t.payment_status === "cancelled"
            ? "Cancelled"
            : "Pending",
    date: t.payment_datetime
        ? bangkokDate(new Date(t.payment_datetime))
        : "",
    time: t.payment_datetime
        ? bangkokTime(new Date(t.payment_datetime))
        : "",
    receiptNo: t.receipt_no,
});
