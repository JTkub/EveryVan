import { BusFront } from "lucide-react";
import { thaiDate } from "../../utils/date";
import { statusClass, statusText } from "../../utils/status";
import { EmptyState } from "../shared/EmptyState";
import type { OperationsController } from "../../controller/pages/useOperationsController";

export function TripListPanel({ operations }: { operations: OperationsController }) {
  const {
    setSelected,
    setScheduleTime,
    setArrivalTime,
    setError,
    isDriver,
    assigned,
    current,
  } = operations;
  return (
    <div className="card-panel">
      <div className="section-head compact">
        <h3>เที่ยวรถ</h3>
        <span className="muted">{assigned.length} รายการ</span>
      </div>
      {assigned.map((v) => (
        <button
          className={`operation-row ${current?.id === v.id ? "selected" : ""}`}
          key={v.id}
          onClick={() => {
            setSelected(v.id);
            setScheduleTime("");
            setArrivalTime("");
            setError("");
          }}
        >
          <div className="mini-icon">
            <BusFront size={19} />
          </div>
          <div>
            <strong>{v.origin} → {v.destination}</strong>
            <small>
              {thaiDate(v.date)} · {v.departureTime} น. · {v.plateNo}
            </small>
          </div>
          <span className={`status-pill ${statusClass(v.status)}`}>
            {statusText[v.status]}
          </span>
        </button>
      ))}
      {assigned.length === 0 && (
        <EmptyState
          text={
            isDriver
              ? "ยังไม่มีเที่ยวรถที่มอบหมายให้คุณ"
              : "ยังไม่มีเที่ยวรถในระบบ"
          }
        />
      )}
    </div>
  );
}
