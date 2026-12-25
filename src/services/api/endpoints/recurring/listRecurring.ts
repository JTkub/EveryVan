import { request } from "../../http/request";
import type { RecurringSchedule } from "../../../../types/domain";

export const listRecurring = () => request<{ schedules: RecurringSchedule[] }>("/recurring-schedules").then(r => r.schedules);
