import type { AccountsController } from "../../controller/pages/useAccountsController";

/** ช่องที่ต่างกันตามบทบาท: ลูกค้า คนขับ หรือพนักงาน */
export function AccountRoleFields({ accounts }: { accounts: AccountsController }) {
  const { form, setForm, selectDriverPhoto } = accounts;
  return form.role === "passenger" ? (
    <div className="field">
      <label>เลขบัตรประชาชน 13 หลัก</label>
      <input
        inputMode="numeric"
        pattern="[0-9]{13}"
        maxLength={13}
        value={form.thaiId}
        onChange={(event) =>
          setForm({
            ...form,
            thaiId: event.target.value.replace(/\D/g, ""),
          })
        }
      />
    </div>
  ) : form.role === "driver" ? (
    <>
      <div className="field">
        <label>เลขใบอนุญาตขับรถ</label>
        <input value={form.licenseId} onChange={(event) => setForm({ ...form, licenseId: event.target.value })} required />
      </div>
      <div className="field">
        <label>รูปคนขับ (ไม่เกิน 180 KB)</label>
        <input type="file" accept="image/*" onChange={selectDriverPhoto} />{form.photo && <img className="driver-photo-preview" src={form.photo} alt="ตัวอย่างรูปคนขับ" />}
      </div>
    </>
  ) : (
    <>
      <div className="field">
        <label>รหัสพนักงาน</label>
        <input
          value={form.employeeId}
          onChange={(event) =>
            setForm({ ...form, employeeId: event.target.value })
          }
          required
        />
      </div>
      <div className="field">
        <label>แผนก</label>
        <input
          value={form.department}
          onChange={(event) =>
            setForm({ ...form, department: event.target.value })
          }
        />
      </div>
    </>
  );
}
