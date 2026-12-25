import { CalendarDays, CircleDollarSign, Ticket } from "lucide-react";
import { useReportsController } from "../../controller/pages/useReportsController";
import { thaiDate } from "../../utils/date";
import { Stat } from "../shared/Stat";
import { TransactionTable } from "./TransactionTable";

export function ReportsPage() {
  const reports = useReportsController();
  const { transactions, success, revenue, today, todayRevenue } = reports;
  return (
    <div className="page-stack">
      <div className="page-intro">
        <div>
          <p className="eyebrow accent">FINANCE REPORT</p>
          <h2>รายงานการเงิน</h2>
          <p className="muted">ตรวจสอบรายการชำระเงินและรายรับของระบบ</p>
        </div>
      </div>
      <div className="stats-grid">
        <Stat
          icon={CircleDollarSign}
          label="รายรับทั้งหมด"
          value={`${revenue.toLocaleString()} ฿`}
          note="รายการที่ชำระสำเร็จ"
          tone="mint"
        />
        <Stat
          icon={CalendarDays}
          label="รายรับวันนี้"
          value={`${todayRevenue.toLocaleString()} ฿`}
          note={thaiDate(today)}
          tone="blue"
        />
        <Stat
          icon={Ticket}
          label="ธุรกรรมสำเร็จ"
          value={success.length}
          note={`จากทั้งหมด ${transactions.length} รายการ`}
          tone="purple"
        />
      </div>
      <div className="card-panel table-panel">
        <div className="section-head compact">
          <h3>รายการล่าสุด</h3>
          <span className="filter-chip">{transactions.length} รายการ</span>
        </div>
        <TransactionTable transactions={transactions} />
      </div>
    </div>
  );
}
