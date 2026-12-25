import type { UserProfile, UserRole } from "../../../types/domain";

export type Session = {
    token: string;
    user: {
        username: string;
        role: UserRole;
        profile: UserProfile;
    };
};
