import { request } from "../../http/request";

export const updateLocation = (id: string, currentStop: string) => request(`/trips/${id}/location`, {
    method: "PATCH",
    body: JSON.stringify({ current_stop: currentStop }),
});
