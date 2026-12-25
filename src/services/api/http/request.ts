import { getSession } from "../session/getSession";
import { ApiRequestError } from "./ApiRequestError";
import { ApiUnavailable } from "./ApiUnavailable";
import { BASE } from "./base";
import { setDataMode } from "./dataMode";

export async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
    const session = getSession();
    const headers = new Headers(options.headers);
    headers.set("Content-Type", "application/json");
    if (session?.token)
        headers.set("Authorization", `Bearer ${session.token}`);
    let response: Response;
    try {
        response = await fetch(`${BASE}${path}`, { ...options, headers });
    }
    catch {
        setDataMode("offline");
        throw new ApiUnavailable("ไม่สามารถเชื่อมต่อ API ได้");
    }
    const data = await response.json().catch(() => ({}));
    setDataMode("online");
    if (!response.ok) {
        if (response.status === 503) {
            setDataMode("offline");
            throw new ApiUnavailable(data.error || "API ยังไม่พร้อมใช้งาน");
        }
        throw new ApiRequestError(data.error || "เกิดข้อผิดพลาดจากเซิร์ฟเวอร์", response.status);
    }
    return data as T;
}
