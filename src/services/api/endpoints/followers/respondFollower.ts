import { request } from "../../http/request";

export const respondFollower = (id: string, status: "accepted" | "denied") => request(`/followers/${id}`, { method: "PATCH", body: JSON.stringify({ status }) });
