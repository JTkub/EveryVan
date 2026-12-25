import { request } from "../../http/request";
import type { UserProfile, UserRole } from "../../../../types/domain";

export const register = (data: {
    username: string;
    password: string;
    role: UserRole;
    profile: UserProfile;
}) => request("/auth/register", {
    method: "POST",
    body: JSON.stringify({
        username: data.username,
        name: data.profile.name,
        email: data.profile.email,
        password: data.password,
        dob: data.profile.dob,
        phone: data.profile.phone,
        thaiId: data.profile.thaiId,
        passportNo: data.profile.passportNo,
    }),
}).then(() => ({ success: true }));
