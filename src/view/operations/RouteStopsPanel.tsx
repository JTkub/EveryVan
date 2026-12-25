import { LocationControl } from "./LocationControl";
import { RouteStopRow } from "./RouteStopRow";
import type { OperationsController } from "../../controller/pages/useOperationsController";
import type { Van } from "../../types/domain";

export function RouteStopsPanel({
  operations,
  current,
}: {
  operations: OperationsController;
  current: Van;
}) {
  const { routeStops } = operations;
  return (
    <div className="card-panel route-dropoff-panel">
      <div className="section-head compact">
        <div>
          <p className="eyebrow accent">ROUTE PICKUPS & DROP-OFFS</p>
          <h3>จุดรับ–ส่งผู้โดยสาร: {current.origin} → {current.destination}</h3>
          <p className="muted">ตรวจคนขึ้นและคนลงแต่ละจุด เมื่อยืนยันคนลงแล้วที่นั่งจะว่างสำหรับผู้โดยสารใหม่</p>
        </div>
      </div>
      <div className="route-dropoff-list">
        {routeStops.map((stop, index) => (
          <RouteStopRow
            key={stop}
            operations={operations}
            current={current}
            stop={stop}
            index={index}
          />
        ))}
      </div>
      <LocationControl operations={operations} current={current} />
    </div>
  );
}
