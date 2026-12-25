import type { Booking, Driver, Van } from "../../types/domain";

export function TicketDriver({ b, van, driver }: { b: Booking; van?: Van; driver?: Driver }) {
  return (
    <div className="ticket-driver">
      {driver?.avatar ? (
        <img src={driver.avatar} alt={driver.name} />
      ) : (
        <span className="avatar small">
          {driver?.name.slice(0, 1) || "-"}
        </span>
      )}
      <span>
        รถ {van?.plateNo || b.plateNo || "-"} · คนขับ{" "}
        {driver?.name || b.driverName || "ไม่ระบุ"}
      </span>
    </div>
  );
}
