import type { AccountFormState } from "../../types/accountForm";

export const newEmployeeForm = (): AccountFormState => ({
  username: "",
  password: "",
  name: "",
  dob: "",
  phone: "",
  email: "",
  role: "staff",
  department: "ฝ่ายจัดคิวรถ",
  employeeId: "",
  licenseId: "",
  photo: "",
  thaiId: "",
  isActive: true,
});
