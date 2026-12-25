import { request } from "../../http/request";
import type { RecurringScheduleInput } from "../../../../types/domain";

export const saveRecurring = (data: RecurringScheduleInput, id?: number) => request<{ recurring_id: number; created: number }>(id ? `/recurring-schedules/${id}` : "/recurring-schedules", {
    method: id ? "PUT" : "POST", body: JSON.stringify(data),
});
