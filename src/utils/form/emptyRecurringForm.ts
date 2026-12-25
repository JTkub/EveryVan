import { bangkokDateInput } from "../date";
import type { RecurringScheduleInput } from "../../types/domain";

export const emptyRecurringForm = (): RecurringScheduleInput => ({
  origin: "กรุงเทพฯ", destination: "", drop_off_points: [], departure_time: "08:00", start_date: bangkokDateInput(),
  duration_minutes: 120, vehicle_type: "Toyota Commuter", license_plate: "", total_seats: 14,
  driver_id: 0, price: 220, enabled: true,
});
