import { request } from "../../http/request";
import type { Van } from "../../../../types/domain";
import { listVans } from "./listVans";

export const updateStatus = (id: string, status: Van["status"], report?: string) => request(`/trips/${id}/status`, {
    method: "PATCH",
    body: JSON.stringify({ status, report }),
}).then(() => listVans().then((v) => v.find((x) => x.id === id)!));
