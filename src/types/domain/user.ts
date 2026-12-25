export interface UserProfile {
  name: string;
  dob: string;
  phone: string;
  email: string;
  thaiId: string;
  photo?: string;
  passportNo?: string;
}

export type UserRole =
  | "passenger"
  | "driver"
  | "staff"
  | "accountant"
  | "dispatcher"
  | "admin";

export type EmployeeRole = "driver" | "staff" | "accountant" | "dispatcher";

export interface SessionUser {
  username: string;
  role: UserRole;
  profile: UserProfile;
}
