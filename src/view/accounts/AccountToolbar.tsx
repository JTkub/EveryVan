import { Search } from "lucide-react";
import type { AccountsController } from "../../controller/pages/useAccountsController";

export function AccountToolbar({ accounts }: { accounts: AccountsController }) {
  const { filter, setFilter, search, setSearch } = accounts;
  return (
    <div className="account-toolbar">
      <div className="account-search">
        <Search size={17} />
        <input
          aria-label="ค้นหาบัญชี"
          placeholder="ค้นหาชื่อ ชื่อผู้ใช้ อีเมล หรือเบอร์โทร"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />
      </div>
      <div className="account-filters" aria-label="กรองประเภทบัญชี">
        {[
          ["all", "ทั้งหมด"],
          ["employees", "พนักงาน"],
          ["customers", "ลูกค้า"],
        ].map(([value, label]) => (
          <button
            key={value}
            className={filter === value ? "active" : ""}
            onClick={() =>
              setFilter(value as "all" | "employees" | "customers")
            }
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
