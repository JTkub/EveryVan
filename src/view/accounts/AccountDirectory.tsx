import { EmptyState } from "../shared/EmptyState";
import { AccountRow } from "./AccountRow";
import { AccountToolbar } from "./AccountToolbar";
import type { AccountsController } from "../../controller/pages/useAccountsController";

export function AccountDirectory({ accounts }: { accounts: AccountsController }) {
  const { loading, filteredUsers } = accounts;
  return (
    <section className="card-panel account-directory">
      <AccountToolbar accounts={accounts} />

      <div className="account-list">
        <div className="account-column-heads" aria-hidden="true">
          <span>บัญชีผู้ใช้</span>
          <span>ประเภท / สถานะ</span>
          <span>ข้อมูลติดต่อ</span>
          <span>ข้อมูลอ้างอิง</span>
          <span>การจัดการ</span>
        </div>
        {loading ? (
          <div className="account-loading">กำลังโหลดบัญชี...</div>
        ) : filteredUsers.length ? (
          filteredUsers.map((user) => (
            <AccountRow key={user.id} accounts={accounts} user={user} />
          ))
        ) : (
          <EmptyState text="ไม่พบบัญชีที่ตรงกับการค้นหา" />
        )}
      </div>
    </section>
  );
}
