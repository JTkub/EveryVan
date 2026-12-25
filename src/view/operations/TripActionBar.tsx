import type { OperationsController } from "../../controller/pages/useOperationsController";
import type { Van } from "../../types/domain";

export function TripActionBar({
  operations,
  current,
}: {
  operations: OperationsController;
  current: Van;
}) {
  const { updateVanStatus, completeTrip, busyAction, runAction } = operations;
  return (
    <div className="action-bar">
      <div>
        <strong>จัดการเที่ยวรถ: {current.destination}</strong>
        <span className="muted">แจ้งสถานะไปยังผู้โดยสารที่จองตั๋วแล้ว</span>
      </div>
      <div className="action-buttons">
        <button
          className="btn outline"
          disabled={!!busyAction || current.status === "Completed"}
          onClick={() =>
            runAction("travelling", () =>
              updateVanStatus(current.id, "Travelling"),
            )
          }
        >
          {busyAction === "travelling" ? "กำลังบันทึก..." : "กำลังเดินทาง"}
        </button>
        <button
          className="btn primary"
          disabled={!!busyAction || current.status === "Completed"}
          onClick={() =>
            runAction("departed", () =>
              updateVanStatus(current.id, "Departed"),
            )
          }
        >
          {busyAction === "departed" ? "กำลังบันทึก..." : "ออกจากสถานีแล้ว"}
        </button>
        <button
          className="btn outline"
          disabled={!!busyAction || current.status === "Completed"}
          onClick={() =>
            runAction("complete", () => completeTrip(current.id))
          }
        >
          {busyAction === "complete" ? "กำลังบันทึก..." : "จบทริป"}
        </button>
      </div>
    </div>
  );
}
