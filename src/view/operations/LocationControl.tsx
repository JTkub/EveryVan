import type { OperationsController } from "../../controller/pages/useOperationsController";
import type { Van } from "../../types/domain";

export function LocationControl({
  operations,
  current,
}: {
  operations: OperationsController;
  current: Van;
}) {
  const {
    updateCurrentStop,
    setCurrentStop,
    busyAction,
    locationStops,
    selectedLocation,
    runAction,
  } = operations;
  return (
    <div className="schedule-control route-location-control">
      <select
        value={selectedLocation}
        onChange={(event) => setCurrentStop(event.target.value)}
      >
        {locationStops.map((stop) => <option key={stop}>{stop}</option>)}
      </select>
      <button
        className="btn primary"
        disabled={!!busyAction || !selectedLocation}
        onClick={() => runAction("location", () => updateCurrentStop(current.id, selectedLocation))}
      >
        {busyAction === "location" ? "กำลังอัปเดต..." : "อัปเดตจุดที่รถถึงแล้ว"}
      </button>
    </div>
  );
}
