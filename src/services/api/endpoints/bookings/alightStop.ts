import { request } from "../../http/request";

export const alightStop = (tripId: string, stop: string) => request<{
    count: number;
}>(`/trips/${tripId}/alight-stop`, {
    method: "POST",
    body: JSON.stringify({ alighting_point: stop }),
});
