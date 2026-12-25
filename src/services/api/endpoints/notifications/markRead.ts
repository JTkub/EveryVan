import { request } from "../../http/request";

export const markRead = () => request("/notifications/read", { method: "POST", body: "{}" });
