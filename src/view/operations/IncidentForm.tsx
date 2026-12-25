import type { OperationsController } from "../../controller/pages/useOperationsController";

export function IncidentForm({ operations }: { operations: OperationsController }) {
  const {
    incident,
    setIncident,
    incidentType,
    setIncidentType,
    error,
    busyAction,
    report,
  } = operations;
  return (
    <div className="card-panel incident-form">
      <h3>แจ้งเหตุขัดข้องหรืออุบัติเหตุ</h3>
      <div className="field">
        <label htmlFor="incident-type">ประเภทเหตุการณ์</label>
        <select
          id="incident-type"
          value={incidentType}
          onChange={(event) =>
            setIncidentType(
              event.target.value as "breakdown" | "accident",
            )
          }
        >
          <option value="breakdown">รถขัดข้อง</option>
          <option value="accident">อุบัติเหตุ</option>
        </select>
      </div>
      <div className="field">
        <label>รายละเอียดเหตุการณ์</label>
        <textarea
          value={incident}
          onChange={(e) => setIncident(e.target.value)}
          placeholder="เช่น รถขัดข้องหรือเกิดอุบัติเหตุบริเวณ..."
        />
      </div>
      <button
        className="btn danger-outline"
        onClick={report}
        disabled={!incident.trim() || !!busyAction}
      >
        {busyAction === "incident"
          ? "กำลังแจ้งเหตุ..."
          : "แจ้งเหตุให้เจ้าหน้าที่ทราบ"}
      </button>
      {error && <div className="alert error">{error}</div>}
    </div>
  );
}
