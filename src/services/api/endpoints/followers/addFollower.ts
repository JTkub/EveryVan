import { request } from "../../http/request";

export const addFollower = (phone: string, relationship: string) => request("/followers", { method: "POST", body: JSON.stringify({ phone, relationship }) });
