import { CircleDollarSign } from "lucide-react";
import type { NavKey } from "../../types/navigation";

export function RevenuePanel({
  revenue,
  onNavigate,
}: {
  revenue: number;
  onNavigate: (key: NavKey) => void;
}) {
  return (
    <div className="card-panel highlight-panel">
      <div className="panel-icon">
        <CircleDollarSign size={21} />
      </div>
      <span className="eyebrow">REVENUE THIS MONTH</span>
      <strong>
        {revenue.toLocaleString()} <small>บาท</small>
      </strong>
      <p>รายรับจากรายการชำระเงินที่สำเร็จ</p>
      <button
        className="btn light full"
        onClick={() => onNavigate("reports")}
      >
        ดูรายงานการเงิน
      </button>
    </div>
  );
}
