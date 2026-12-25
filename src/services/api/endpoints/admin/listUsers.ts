import { request } from "../../http/request";
import type { ManagedUser } from "../../../../types/domain";

export const listUsers = () => request<{
    users: ManagedUser[];
}>("/admin/users").then((response) => response.users);
