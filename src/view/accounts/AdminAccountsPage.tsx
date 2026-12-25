import { UsersRound } from "lucide-react";
import { useAccountsController } from "../../controller/pages/useAccountsController";
import { AccountDirectory } from "./AccountDirectory";
import { AccountForm } from "./AccountForm";
import { AccountStats } from "./AccountStats";

export function AdminAccountsPage() {
  const accounts = useAccountsController();
  const { formOpen, error, message, openCreate } = accounts;
  return (
    <div className="page-stack account-page">
      <div className="page-intro">
        <div>
          <p className="eyebrow accent">ACCOUNT MANAGEMENT</p>
          <h2>จัดการบัญชีผู้ใช้งาน</h2>
          <p className="muted">
            จัดการบัญชีพนักงานและแก้ไขข้อมูลบัญชีลูกค้าในระบบ
          </p>
        </div>
        <button className="btn primary" onClick={openCreate}>
          <UsersRound size={17} /> เพิ่มบัญชีพนักงาน
        </button>
      </div>

      <AccountStats accounts={accounts} />

      {error && <div className="alert error">{error}</div>}
      {message && <div className="alert success">{message}</div>}

      {formOpen && <AccountForm accounts={accounts} />}

      <AccountDirectory accounts={accounts} />
    </div>
  );
}
