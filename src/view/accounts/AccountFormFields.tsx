import { bangkokDateInput } from "../../utils/date";
import { employeeRoleLabel } from "../../utils/role";
import { AccountRoleFields } from "./AccountRoleFields";
import type { AccountsController } from "../../controller/pages/useAccountsController";
import type { EmployeeRole } from "../../types/domain";

export function AccountFormFields({ accounts }: { accounts: AccountsController }) {
  const { form, setForm, editing } = accounts;
  return (
    <div className="account-form-grid">
      <div className="field">
        <label>ชื่อ-นามสกุล</label>
        <input
          value={form.name}
          onChange={(event) => setForm({ ...form, name: event.target.value })}
          autoComplete="name"
          required
        />
      </div>
      <div className="field">
        <label>ประเภทบัญชี / บทบาท</label>
        {form.role === "passenger" ? (
          <input value="ลูกค้า / ผู้โดยสาร" disabled />
        ) : (
          <select
            value={form.role}
            onChange={(event) =>
              setForm({
                ...form,
                role: event.target.value as EmployeeRole,
                department:
                  event.target.value === "driver" ? "" : form.department,
                employeeId:
                  event.target.value === "driver" ? "" : form.employeeId,
                licenseId:
                  event.target.value === "driver" ? form.licenseId : "",
              })
            }
          >
            {Object.entries(employeeRoleLabel).map(([role, label]) => (
              <option key={role} value={role}>
                {label}
              </option>
            ))}
          </select>
        )}
      </div>
      <div className="field">
        <label>ชื่อผู้ใช้</label>
        <input
          value={form.username}
          onChange={(event) =>
            setForm({
              ...form,
              username: event.target.value.toLowerCase().replace(/\s/g, ""),
            })
          }
          autoComplete="username"
          required
        />
      </div>
      <div className="field">
        <label>{editing ? "รหัสผ่านใหม่ (ไม่บังคับ)" : "รหัสผ่าน"}</label>
        <input
          type="password"
          value={form.password || ""}
          onChange={(event) =>
            setForm({ ...form, password: event.target.value })
          }
          autoComplete="new-password"
          minLength={8}
          required={!editing}
        />
      </div>
      <div className="field">
        <label>อีเมล</label>
        <input
          type="email"
          value={form.email}
          onChange={(event) =>
            setForm({ ...form, email: event.target.value })
          }
          autoComplete="email"
          required
        />
      </div>
      <div className="field">
        <label>เบอร์โทรศัพท์</label>
        <input
          type="tel"
          value={form.phone}
          onChange={(event) =>
            setForm({
              ...form,
              phone: event.target.value.replace(/\D/g, ""),
            })
          }
          autoComplete="tel"
          maxLength={10}
        />
      </div>
      <div className="field">
        <label>วันเกิด</label>
        <input
          type="date"
          max={bangkokDateInput()}
          value={form.dob}
          onChange={(event) => setForm({ ...form, dob: event.target.value })}
        />
      </div>
      <AccountRoleFields accounts={accounts} />
    </div>
  );
}
