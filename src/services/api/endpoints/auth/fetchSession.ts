import { ApiRequestError } from "../../http/ApiRequestError";
import { request } from "../../http/request";
import { saveSession } from "../../session/saveSession";
import type { Session } from "../../session/Session";

export const fetchSession = () => request<Session>("/auth/session")
    .then((s) => {
    saveSession(s);
    return s;
})
    .catch((error) => {
    if (error instanceof ApiRequestError && error.status === 401) {
        saveSession(null);
        return null;
    }
    throw error;
});
