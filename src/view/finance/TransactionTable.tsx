import { thaiDate } from "../../utils/date";
import { statusClass } from "../../utils/status";
import { EmptyState } from "../shared/EmptyState";
import type { Transaction } from "../../types/domain";

export function TransactionTable({ transactions }: { transactions: Transaction[] }) {
  return transactions.length > 0 ? (
    <div className="table-wrap">
      <table>
        <thead>
          <tr>
            <th>รายการ</th>
            <th>ผู้โดยสาร</th>
            <th>วันที่</th>
            <th>ยอดเงิน</th>
            <th>สถานะ</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((t) => (
            <tr key={t.id}>
              <td>
                <strong>{t.receiptNo || t.id}</strong>
                <small>Booking #{t.bookingId}</small>
              </td>
              <td>{t.passengerName}</td>
              <td>
                {thaiDate(t.date)}
                <small>{t.time} น.</small>
              </td>
              <td>
                <strong>{t.amount.toLocaleString()} บาท</strong>
              </td>
              <td>
                <span className={`status-pill ${statusClass(t.status)}`}>
                  {t.status === "Success"
                    ? "สำเร็จ"
                    : t.status === "Pending"
                      ? "รอดำเนินการ"
                      : "ยกเลิก"}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  ) : (
    <EmptyState text="ยังไม่มีรายการชำระเงิน" />
  );
}
