import { useOperationsController } from "../../controller/pages/useOperationsController";
import { IncidentForm } from "./IncidentForm";
import { PassengerPanel } from "./PassengerPanel";
import { RouteStopsPanel } from "./RouteStopsPanel";
import { ScheduleEditor } from "./ScheduleEditor";
import { TripActionBar } from "./TripActionBar";
import { TripListPanel } from "./TripListPanel";

export function OperationsPage() {
  const operations = useOperationsController();
  const { error, isDriver, current } = operations;
  return (
    <div className="page-stack">
      <div className="page-intro">
        <div>
          <p className="eyebrow accent">
            {isDriver ? "DRIVER CONSOLE" : "OPERATIONS"}
          </p>
          <h2>{isDriver ? "ตารางงานและผู้โดยสาร" : "จัดการเที่ยวรถ"}</h2>
          <p className="muted">
            ดูจำนวนผู้โดยสาร ตรวจตั๋ว และอัปเดตสถานะการเดินรถ
          </p>
        </div>
        <span className="live-tag">
          <i /> LIVE
        </span>
      </div>
      <div className="operations-layout">
        <TripListPanel operations={operations} />
        <PassengerPanel operations={operations} />
      </div>
      {current && <RouteStopsPanel operations={operations} current={current} />}
      {current && <TripActionBar operations={operations} current={current} />}
      {!isDriver && current && <ScheduleEditor operations={operations} current={current} />}
      {isDriver && current && <IncidentForm operations={operations} />}
      {error && !isDriver && <div className="alert error">{error}</div>}
    </div>
  );
}
