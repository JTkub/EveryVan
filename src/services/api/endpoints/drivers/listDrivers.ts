import { request } from "../../http/request";
import { mapDriver } from "../../mappers/mapDriver";

export const listDrivers = () => request<{
    drivers: any[];
}>("/drivers").then((r) => r.drivers.map(mapDriver));
