import type { OperationsController } from "../../controller/pages/useOperationsController";
import type { Van } from "../../types/domain";

export function RouteStopRow({
  operations,
  current,
  stop,
  index,
}: {
  operations: OperationsController;
  current: Van;
  stop: string;
  index: number;
}) {
  const {
    alightPassengersAtStop,
    busyAction,
    passengers,
    passengersAtStop,
    runAction,
  } = operations;
  const riders = passengersAtStop(stop);
  const boardedRiders = riders.filter((rider) => rider.status === "Boarded");
  const pickups = passengers.filter((rider) => rider.boardingPoint === stop && (rider.status === "Paid" || rider.status === "Pending Payment"));
  return (
    <div className="route-dropoff-stop">
      <div className="route-stop-marker">
        <span>{index + 1}</span>
        <i />
      </div>
      <div>
        <strong>{stop}</strong>
        <small>ขึ้น: {pickups.length ? pickups.map((rider) => `${rider.passengerName} (ที่นั่ง ${rider.seatNo})`).join(" · ") : "ไม่มีผู้โดยสารรอขึ้น"}</small>
        {riders.length ? (
          <small>
            ลง: {riders.map((rider) => `${rider.passengerName} (ที่นั่ง ${rider.seatNo})`).join(" · ")}
          </small>
        ) : (
          <small>ไม่มีผู้โดยสารลงที่จุดนี้</small>
        )}
      </div>
      <span className="seat-capacity">ขึ้น {pickups.length} · ลง {riders.filter((rider) => rider.status === "Boarded" || rider.status === "Paid" || rider.status === "Pending Payment").length}</span>
      {!!boardedRiders.length && (
        <button
          className="btn small primary"
          disabled={!!busyAction}
          onClick={() => runAction(`alight-stop-${stop}`, () => alightPassengersAtStop(current.id, stop).then(() => undefined))}
        >
          ส่งผู้โดยสาร {boardedRiders.length} คน
        </button>
      )}
    </div>
  );
}
