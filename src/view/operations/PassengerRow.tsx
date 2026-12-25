import { statusClass, statusText } from "../../utils/status";
import type { OperationsController } from "../../controller/pages/useOperationsController";
import type { Booking } from "../../types/domain";

export function PassengerRow({ operations, p }: { operations: OperationsController; p: Booking }) {
  const {
    currentUser,
    boardPassenger,
    alightPassenger,
    busyAction,
    isDriver,
    runAction,
  } = operations;
  return (
    <div className="passenger-row">
      <div className="avatar small">{p.passengerName.slice(0, 1)}</div>
      <div>
        <strong>{p.passengerName}</strong>
        <small>
          ที่นั่ง {p.seatNo} · ขึ้นที่ {p.boardingPoint || "ต้นทาง"} · ลงที่ {p.dropOffPoint || "ปลายทาง"} · Booking #{p.id}
        </small>
      </div>
      <span className={`status-pill ${statusClass(p.status)}`}>
        {statusText[p.status]}
      </span>
      {(isDriver ||
        currentUser?.role === "staff" ||
        currentUser?.role === "dispatcher") &&
        p.status === "Paid" && (
          <button
            className="btn small primary"
            disabled={busyAction === `board-${p.id}`}
            onClick={() =>
              runAction(`board-${p.id}`, async () => {
                await boardPassenger(p.id);
              })
            }
          >
            เช็กอิน
          </button>
        )}
      {(isDriver ||
        currentUser?.role === "staff" ||
        currentUser?.role === "dispatcher") &&
        p.status === "Boarded" && (
          <button
            className="btn small outline"
            disabled={busyAction === `alight-${p.id}`}
            onClick={() =>
              runAction(`alight-${p.id}`, async () => {
                const released = await alightPassenger(p.id);
                if (!released) throw new Error("ไม่สามารถปล่อยที่นั่งได้");
              })
            }
          >
            ลงระหว่างทาง
          </button>
        )}
    </div>
  );
}
