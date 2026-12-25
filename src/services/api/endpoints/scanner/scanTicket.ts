import { request } from "../../http/request";

export const scanTicket = (value: string) => request<{
    valid: boolean;
    status: string;
    already_checked_in: boolean;
    payment_status: string;
    ticket: any;
}>("/scan", {
    method: "POST",
    body: JSON.stringify({ qr_code: value }),
});
