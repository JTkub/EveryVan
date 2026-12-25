import { request } from "../../http/request";
import type { UserProfile } from "../../../../types/domain";

export const updateProfile = (_username: string, profile: UserProfile) => request<{
    profile: UserProfile;
}>("/auth/profile", {
    method: "PUT",
    body: JSON.stringify({
        name: profile.name,
        email: profile.email,
        dob: profile.dob,
        phone: profile.phone,
        thaiId: profile.thaiId,
    }),
}).then((r) => r.profile);
