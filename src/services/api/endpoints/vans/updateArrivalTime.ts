import { request } from "../../http/request";
import { listVans } from "./listVans";

export const updateArrivalTime = (id: string, arrive_time: string) => request(`/trips/${id}/time`, {
    method: "PATCH",
    body: JSON.stringify({ arrive_time }),
}).then(() => listVans().then((v) => v.find((x) => x.id === id)!));
