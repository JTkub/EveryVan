import { request } from "../../http/request";

export const listNotifications = () => request<{
    notifications: any[];
}>("/notifications").then((r) => r.notifications);
