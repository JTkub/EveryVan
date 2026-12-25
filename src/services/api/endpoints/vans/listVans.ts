import { request } from "../../http/request";
import { mapVan } from "../../mappers/mapVan";

export const listVans = () => request<{
    vans: any[];
}>("/trips").then((r) => r.vans.map(mapVan));
