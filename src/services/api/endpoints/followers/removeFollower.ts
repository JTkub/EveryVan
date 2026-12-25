import { request } from "../../http/request";

export const removeFollower = (id: string) => request(`/followers/${id}`, { method: "DELETE" });
