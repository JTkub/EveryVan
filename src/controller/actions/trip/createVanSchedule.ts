import { api } from "../../../services/api";
import { vehicleCapacity } from "../../../utils/vehicle";
import type { VanStore } from "../../store/VanStore";

export const createVanScheduleAction =
  ({ refreshDatabase, addNotification }: VanStore) =>
  async (data: {
    origin: string;
    plateNo: string;
    vanType: string;
    capacity: number;
    destination: string;
    dropOffPoints: string[];
    departureTime: string;
    price: number;
    driverId: string;
    date: string;
  }) => {
    await api.vans.create({
      origin: data.origin,
      destination: data.destination,
      drop_off_points: data.dropOffPoints,
      departure_time: `${data.date}T${data.departureTime}:00+07:00`,
      vehicle_type: data.vanType,
      license_plate: data.plateNo,
      total_seats: vehicleCapacity(data.vanType),
      driver_id: Number(data.driverId),
      price: data.price,
    });
    await refreshDatabase();
    addNotification(
      `เพิ่มตารางเดินรถใหม่: ${data.origin} → ${data.destination} เวลา ${data.departureTime} น. วันที่ ${data.date}`,
      "schedule_change",
    );
  };
