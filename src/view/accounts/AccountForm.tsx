import { Check } from "lucide-react";
import { AccountFormFields } from "./AccountFormFields";
import { AccountFormHead } from "./AccountFormHead";
import type { AccountsController } from "../../controller/pages/useAccountsController";

export function AccountForm({ accounts }: { accounts: AccountsController }) {
  const { setFormOpen, busy, saveAccount } = accounts;
  return (
    <form className="card-panel account-form" onSubmit={saveAccount}>
      <AccountFormHead accounts={accounts} />
      <AccountFormFields accounts={accounts} />
      <div className="form-actions">
        <button
          type="button"
          className="btn outline"
          onClick={() => setFormOpen(false)}
        >
          ยกเลิก
        </button>
        <button className="btn primary" disabled={busy}>
          <Check size={16} /> {busy ? "กำลังบันทึก..." : "บันทึกบัญชี"}
        </button>
      </div>
    </form>
  );
}
