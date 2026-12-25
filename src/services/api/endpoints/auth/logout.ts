import { ApiRequestError } from "../../http/ApiRequestError";
import { ApiUnavailable } from "../../http/ApiUnavailable";
import { request } from "../../http/request";
import { saveSession } from "../../session/saveSession";

export const logout = async () => {
    try {
        await request("/auth/logout", { method: "POST", body: "{}" });
    }
    catch (error) {
        if (!(error instanceof ApiUnavailable) &&
            !(error instanceof ApiRequestError && error.status === 401))
            throw error;
    }
    saveSession(null);
};
