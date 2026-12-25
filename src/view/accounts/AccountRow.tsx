import { roleLabel } from "../../utils/role";
import type { AccountsController } from "../../controller/pages/useAccountsController";
import type { ManagedUser } from "../../types/domain";

export function AccountRow({ accounts, user }: { accounts: AccountsController; user: ManagedUser }) {
  const { actionId, openEdit, toggleAccount } = accounts;
  const isCustomer = user.role === "passenger";
  const isAdmin = user.role === "admin";
  return (
    <article className="account-row">
      <div className="account-identity">
        <span className="avatar">{user.name.slice(0, 1)}</span>
        <div>
          <strong>{user.name}</strong>
          <small>@{user.username}</small>
        </div>
      </div>
      <div className="account-role">
        <span className={`role-badge ${user.role}`}>
          {roleLabel[user.role]}
        </span>
        <span
          className={`account-status ${user.isActive ? "active" : "inactive"}`}
        >
          {user.isActive ? "ใช้งานอยู่" : "ปิดใช้งาน"}
        </span>
      </div>
      <div className="account-contact">
        <strong>{user.email}</strong>
        <small>{user.phone || "ไม่ระบุเบอร์โทร"}</small>
      </div>
      <div className="account-meta">
        <strong>
          {isCustomer
            ? user.thaiId || "ไม่ระบุเลขบัตร"
            : isAdmin
              ? "บัญชีผู้ดูแลหลัก"
              : user.role === "driver"
                ? user.licenseId
                : user.employeeId}
        </strong>
        <small>
          {isCustomer
            ? "เลขบัตรประชาชน"
            : user.department || roleLabel[user.role]}
        </small>
      </div>
      <div className="account-actions">
        {isAdmin ? (
          <span className="read-only-label">
            บัญชีหลัก
          </span>
        ) : (
          <>
            <button
              className="btn outline small"
              onClick={() => openEdit(user)}
            >
              แก้ไข
            </button>
            <button
              className={`btn small ${user.isActive ? "danger-outline" : "activate"}`}
              disabled={actionId === user.id}
              onClick={() => void toggleAccount(user)}
            >
              {actionId === user.id
                ? "กำลังบันทึก"
                : user.isActive
                  ? "ปิดใช้งาน"
                  : "เปิดใช้งาน"}
            </button>
          </>
        )}
      </div>
    </article>
  );
}
