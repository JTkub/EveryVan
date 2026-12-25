import { request } from "../../http/request";

export const listFollowers = () => request<{
    outgoing: any[];
    incoming: any[];
    tracking: any[];
}>("/followers");
