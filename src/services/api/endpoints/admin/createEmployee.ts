import { request } from "../../http/request";
import type { EmployeeAccountInput, ManagedUser } from "../../../../types/domain";

export const createEmployee = (data: EmployeeAccountInput) => request<{
    user: ManagedUser;
}>("/admin/employees", {
    method: "POST",
    body: JSON.stringify(data),
}).then((response) => response.user);
