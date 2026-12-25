import { ShieldCheck, UsersRound, X } from "lucide-react";
import { Stat } from "../shared/Stat";
import type { AccountsController } from "../../controller/pages/useAccountsController";

export function AccountStats({ accounts }: { accounts: AccountsController }) {
  const { employeeCount, customerCount, inactiveCount } = accounts;
  return (
    <div className="stats-grid account-stats">
      <Stat
        icon={ShieldCheck}
        label="บัญชีพนักงาน"
        value={employeeCount}
        note="ไม่รวมผู้ดูแลระบบ"
        tone="blue"
      />
      <Stat
        icon={UsersRound}
        label="บัญชีลูกค้า"
        value={customerCount}
        note="แอดมินแก้ไขข้อมูลได้"
        tone="purple"
      />
      <Stat
        icon={X}
        label="ปิดใช้งาน"
        value={inactiveCount}
        note="ไม่สามารถเข้าสู่ระบบ"
        tone="orange"
      />
    </div>
  );
}
