import { useState } from "react";
import { useVan } from "../../context/VanContext";
import { bangkokDateInput } from "../../utils/date";
import { tripStops } from "../../utils/journey";

/** เที่ยวรถที่เลือก ผู้โดยสาร จุดรับ–ส่ง เวลา และการแจ้งเหตุ */
export function useOperationsController() {
  const {
    vans,
    bookings,
    drivers,
    currentUser,
    updateVanStatus,
    updateDepartureTime,
    updateArrivalTime,
    updateCurrentStop,
    boardPassenger,
    alightPassenger,
    alightPassengersAtStop,
    completeTrip,
  } = useVan();
  const [selected, setSelected] = useState<string>("");
  const [incident, setIncident] = useState("");
  const [incidentType, setIncidentType] = useState<"breakdown" | "accident">(
    "breakdown",
  );
  const [scheduleTime, setScheduleTime] = useState("");
  const [arrivalTime, setArrivalTime] = useState("");
  const [currentStop, setCurrentStop] = useState("");
  const [error, setError] = useState("");
  const [busyAction, setBusyAction] = useState("");
  const isDriver = currentUser?.role === "driver";
  const driverRecord = drivers.find(
    (driver) =>
      driver.phone === currentUser?.profile.phone ||
      driver.name === currentUser?.profile.name,
  );
  const assigned = isDriver
    ? vans.filter((v) => !driverRecord || v.driverId === driverRecord.id)
    : vans;
  const current = assigned.find((v) => v.id === selected) || assigned[0];
  const passengers = bookings.filter(
    (b) => b.vanId === current?.id && b.status !== "Cancelled",
  );
  const routeStops = current ? [current.origin, ...tripStops(current)] : [];
  const locationStops = routeStops.slice(Math.max(routeStops.indexOf(current?.currentStop || ""), 0));
  const selectedLocation = locationStops.includes(currentStop) ? currentStop : locationStops[0] || "";
  const passengersAtStop = (stop: string) =>
    passengers.filter((passenger) =>
      (passenger.dropOffPoint || current?.destination) === stop &&
      (passenger.status === "Boarded" || passenger.status === "Paid" || passenger.status === "Pending Payment"),
    );
  const runAction = async (name: string, action: () => Promise<void>) => {
    setError("");
    setBusyAction(name);
    try {
      await action();
    } catch (e) {
      setError(e instanceof Error ? e.message : "ดำเนินการไม่สำเร็จ");
    } finally {
      setBusyAction("");
    }
  };
  const report = async () => {
    if (!current || !incident.trim()) return;
    await runAction("incident", async () => {
      await updateVanStatus(
        current.id,
        "Accident",
        incident.trim(),
        incidentType,
      );
      setIncident("");
    });
  };
  const saveTime = async () => {
    if (!current || !scheduleTime) return;
    await runAction("departure", async () => {
      await updateDepartureTime(
        current.id,
        `${current.date || bangkokDateInput()}T${scheduleTime}:00+07:00`,
      );
      setScheduleTime("");
    });
  };
  const saveArrival = async () => {
    if (!current || !arrivalTime) return;
    await runAction("arrival", async () => {
      await updateArrivalTime(
        current.id,
        `${current.date || bangkokDateInput()}T${arrivalTime}:00+07:00`,
      );
      setArrivalTime("");
    });
  };

  return {
    currentUser,
    updateVanStatus,
    updateCurrentStop,
    boardPassenger,
    alightPassenger,
    alightPassengersAtStop,
    completeTrip,
    setSelected,
    incident,
    setIncident,
    incidentType,
    setIncidentType,
    scheduleTime,
    setScheduleTime,
    arrivalTime,
    setArrivalTime,
    setCurrentStop,
    error,
    setError,
    busyAction,
    isDriver,
    assigned,
    current,
    passengers,
    routeStops,
    locationStops,
    selectedLocation,
    passengersAtStop,
    runAction,
    report,
    saveTime,
    saveArrival,
  };
}

export type OperationsController = ReturnType<typeof useOperationsController>;
