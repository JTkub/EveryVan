import type { OperationsController } from "../../controller/pages/useOperationsController";
import type { Van } from "../../types/domain";

export function ScheduleEditor({
  operations,
  current,
}: {
  operations: OperationsController;
  current: Van;
}) {
  const {
    scheduleTime,
    setScheduleTime,
    arrivalTime,
    setArrivalTime,
    busyAction,
    saveTime,
    saveArrival,
  } = operations;
  return (
    <div className="card-panel schedule-editor">
      <h3>ปรับเวลารถเข้า-ออก</h3>
      <div className="schedule-control">
        <input
          aria-label="เวลาออกใหม่"
          type="time"
          value={scheduleTime || current.departureTime}
          onChange={(e) => setScheduleTime(e.target.value)}
        />
        <button
          className="btn primary"
          onClick={saveTime}
          disabled={!scheduleTime || !!busyAction}
        >
          {busyAction === "departure" ? "กำลังบันทึก..." : "บันทึกเวลาออก"}
        </button>
      </div>
      <div className="schedule-control">
        <input
          aria-label="เวลาถึงใหม่"
          type="time"
          value={arrivalTime || current.arrivalTime || ""}
          onChange={(e) => setArrivalTime(e.target.value)}
        />
        <button
          className="btn outline"
          onClick={saveArrival}
          disabled={!arrivalTime || !!busyAction}
        >
          {busyAction === "arrival" ? "กำลังบันทึก..." : "บันทึกเวลาถึง"}
        </button>
      </div>
    </div>
  );
}
