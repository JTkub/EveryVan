import { request } from "../../http/request";

export const createVan = (data: {
    origin: string;
    destination: string;
    drop_off_points: string[];
    departure_time: string;
    vehicle_type: string;
    license_plate: string;
    total_seats: number;
    driver_id: number;
    price: number;
}) => request<{
    trip: any;
}>("/trips", {
    method: "POST",
    body: JSON.stringify(data),
}).then((r) => r.trip);
