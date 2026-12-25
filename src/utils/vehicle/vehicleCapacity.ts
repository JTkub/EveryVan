import { VEHICLE_CAPACITIES } from "./vehicleCapacities";
import type { VehicleType } from "./vehicleCapacities";

export const vehicleCapacity = (vehicleType: string) =>
  VEHICLE_CAPACITIES[vehicleType as VehicleType] ?? 14;
