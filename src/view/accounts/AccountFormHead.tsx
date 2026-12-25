import { X } from "lucide-react";
import type { AccountsController } from "../../controller/pages/useAccountsController";

export function AccountFormHead({ accounts }: { accounts: AccountsController }) {
  const { editing, setFormOpen } = accounts;
  return (
    <div className="account-form-head">
      <div>
        <p className="eyebrow accent">
          {editing?.role === "passenger"
            ? "EDIT CUSTOMER"
            : editing
              ? "EDIT EMPLOYEE"
              : "NEW EMPLOYEE"}
        </p>
        <h3>
          {editing
            ? `แก้ไขบัญชี ${editing.username}`
            : "เพิ่มบัญชีพนักงาน"}
        </h3>
        <p className="muted">
          {editing
            ? "แก้ข้อมูลหรือกำหนดรหัสผ่านใหม่ได้ โดยเว้นช่องรหัสผ่านไว้หากไม่ต้องการเปลี่ยน"
            : "พนักงานสามารถใช้ชื่อผู้ใช้และรหัสผ่านนี้เข้าสู่ระบบได้ทันที"}
        </p>
      </div>
      <button
        type="button"
        className="icon-button"
        aria-label="ปิดแบบฟอร์ม"
        onClick={() => setFormOpen(false)}
      >
        <X size={19} />
      </button>
    </div>
  );
}
