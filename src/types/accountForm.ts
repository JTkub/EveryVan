import type { EmployeeAccountInput, EmployeeRole } from "./domain";

export type AccountFormState = Omit<EmployeeAccountInput, "role"> & {
  role: EmployeeRole | "passenger";
  thaiId: string;
};
