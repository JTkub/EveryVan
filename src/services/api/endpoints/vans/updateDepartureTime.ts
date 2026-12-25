import { request } from "../../http/request";
import { listVans } from "./listVans";

export const updateDepartureTime = (id: string, departure_time: string) => request(`/trips/${id}/time`, {
    method: "PATCH",
    body: JSON.stringify({ departure_time }),
}).then(() => listVans().then((v) => v.find((x) => x.id === id)!));
