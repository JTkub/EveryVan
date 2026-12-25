import { request } from "../../http/request";
import { saveSession } from "../../session/saveSession";
import type { Session } from "../../session/Session";

export const login = (username: string, password: string) => request<Session>("/auth/login", {
    method: "POST",
    body: JSON.stringify({ username, password }),
}).then((s) => {
    saveSession(s);
    return s;
});
