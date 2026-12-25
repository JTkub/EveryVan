import { EmptyState } from "../shared/EmptyState";
import { PassengerRow } from "./PassengerRow";
import type { OperationsController } from "../../controller/pages/useOperationsController";

export function PassengerPanel({ operations }: { operations: OperationsController }) {
  const { current, passengers } = operations;
  return (
    <div className="card-panel passenger-panel">
      <div className="section-head compact">
        <div>
          <h3>ผู้โดยสาร</h3>
          <p className="muted">
            {passengers.length} คน · เช็กอินแล้ว{" "}
            {passengers.filter((p) => p.status === "Boarded").length} คน
          </p>
        </div>
      </div>
      {passengers.map((p) => (
        <PassengerRow key={p.id} operations={operations} p={p} />
      ))}
      {!passengers.length && (
        <EmptyState
          text={
            current ? "ยังไม่มีผู้โดยสารในเที่ยวนี้" : "กรุณาเลือกเที่ยวรถ"
          }
        />
      )}
    </div>
  );
}
