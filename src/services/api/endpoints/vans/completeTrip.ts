import { request } from "../../http/request";
import { listVans } from "./listVans";

export const completeTrip = (id: string) => request(`/trips/${id}/complete`, { method: "POST", body: "{}" }).then(() => listVans().then((v) => v.find((x) => x.id === id)!));
