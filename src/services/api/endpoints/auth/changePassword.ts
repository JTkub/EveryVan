import { request } from "../../http/request";

export const changePassword = (currentPassword: string, newPassword: string) => request<{
    ok: boolean;
}>("/auth/password", {
    method: "PUT",
    body: JSON.stringify({ currentPassword, newPassword }),
});
