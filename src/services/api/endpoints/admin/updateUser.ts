import { request } from "../../http/request";
import type { ManagedAccountUpdateInput, ManagedUser } from "../../../../types/domain";

export const updateUser = (id: number, data: ManagedAccountUpdateInput) => request<{
    user: ManagedUser;
}>(`/admin/users/${id}`, {
    method: "PATCH",
    body: JSON.stringify(data),
}).then((response) => response.user);
