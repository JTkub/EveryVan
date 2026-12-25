import type { EmployeeRole } from "../../types/domain";

export const employeeRoleLabel: Record<EmployeeRole, string> = {
  staff: "พนักงานจัดคิว",
  dispatcher: "พนักงานควบคุมคิว",
  accountant: "เจ้าหน้าที่บัญชี",
  driver: "คนขับรถ",
};
