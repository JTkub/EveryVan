import type { EmployeeRole, UserRole } from "./user";

export interface ManagedUser {
  id: number;
  username: string;
  name: string;
  dob: string;
  phone: string;
  email: string;
  role: UserRole;
  isActive: boolean;
  createdAt: string;
  department: string;
  employeeId: string;
  licenseId: string;
  photo?: string;
  thaiId: string;
}

export interface EmployeeAccountInput {
  username: string;
  password?: string;
  name: string;
  dob: string;
  phone: string;
  email: string;
  role: EmployeeRole;
  department: string;
  employeeId: string;
  licenseId: string;
  photo?: string;
  isActive?: boolean;
}

export interface ManagedAccountUpdateInput {
  username?: string;
  password?: string;
  name?: string;
  dob?: string;
  phone?: string;
  email?: string;
  role?: EmployeeRole | "passenger";
  department?: string;
  employeeId?: string;
  licenseId?: string;
  photo?: string;
  thaiId?: string;
  isActive?: boolean;
}
