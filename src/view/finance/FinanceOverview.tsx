import { ArrowRight, Check, CircleDollarSign, Clock3 } from "lucide-react";
import {
  useFinanceOverviewController,
} from "../../controller/pages/useFinanceOverviewController";
import { Stat } from "../shared/Stat";
import { TransactionTable } from "./TransactionTable";
import type { NavKey } from "../../types/navigation";

export function FinanceOverview({
  onNavigate,
}: {
  onNavigate: (key: NavKey) => void;
}) {
  const finance = useFinanceOverviewController();
  const { transactions, success, revenue, pending } = finance;
  return (
    <div className="page-stack">
      <div className="welcome-row">
        <div>
          <p className="eyebrow accent">FINANCE OVERVIEW</p>
          <h2>ภาพรวมการเงิน</h2>
          <p className="muted">สรุปรายรับและสถานะธุรกรรมล่าสุดของ EveryVan</p>
        </div>
        <button className="btn primary" onClick={() => onNavigate("reports")}>
          <CircleDollarSign size={16} /> ดูรายงานทั้งหมด
        </button>
      </div>
      <div className="stats-grid">
        <Stat
          icon={CircleDollarSign}
          label="รายรับสะสม"
          value={`${revenue.toLocaleString()} ฿`}
          note="จากรายการชำระสำเร็จ"
          tone="mint"
        />
        <Stat
          icon={Check}
          label="ชำระสำเร็จ"
          value={success.length}
          note="ธุรกรรมทั้งหมด"
          tone="blue"
        />
        <Stat
          icon={Clock3}
          label="รอดำเนินการ"
          value={pending.length}
          note="รายการที่ต้องติดตาม"
          tone="orange"
        />
      </div>
      <div className="card-panel table-panel">
        <div className="section-head compact">
          <div>
            <h3>ธุรกรรมล่าสุด</h3>
            <p className="muted">5 รายการล่าสุดจากระบบ</p>
          </div>
          <button className="text-button" onClick={() => onNavigate("reports")}>
            ดูทั้งหมด <ArrowRight size={15} />
          </button>
        </div>
        <TransactionTable transactions={transactions.slice(0, 5)} />
      </div>
    </div>
  );
}
