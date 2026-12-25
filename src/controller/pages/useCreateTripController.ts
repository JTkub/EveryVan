import { useState } from "react";
import { useVan } from "../../context/VanContext";
import { bangkokDateTimeInput } from "../../utils/date";
import { vehicleCapacity } from "../../utils/vehicle";

/** ฟอร์มเพิ่มเที่ยวรถเฉพาะวัน */
export function useCreateTripController() {
  const { drivers, createVanSchedule } = useVan();
  const [origin, setOrigin] = useState("กรุงเทพฯ");
  const [destination, setDestination] = useState("พัทยา");
  const [departure, setDeparture] = useState(
    bangkokDateTimeInput(new Date(Date.now() + 3600000)),
  );
  const [vehicle, setVehicle] = useState("Toyota Commuter");
  const [plate, setPlate] = useState("");
  const seats = vehicleCapacity(vehicle);
  const [price, setPrice] = useState(220);
  const [driverId, setDriverId] = useState("");
  const [dropOffPoints, setDropOffPoints] = useState<string[]>([]);
  const [dropOffInput, setDropOffInput] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setMessage("");
    setBusy(true);
    try {
      const [date, time] = departure.split("T");
      await createVanSchedule({
        origin,
        destination,
        dropOffPoints,
        departureTime: time,
        date,
        vanType: vehicle,
        plateNo: plate,
        capacity: seats,
        driverId,
        price,
      });
      setMessage(
        "เพิ่มเที่ยวรถเรียบร้อยแล้ว รายการใหม่แสดงในหน้าจัดการเที่ยวรถทันที",
      );
      setPlate("");
      setDropOffPoints([]);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "ไม่สามารถเพิ่มเที่ยวรถได้",
      );
    } finally {
      setBusy(false);
    }
  };

  return {
    drivers,
    origin,
    setOrigin,
    destination,
    setDestination,
    departure,
    setDeparture,
    vehicle,
    setVehicle,
    plate,
    setPlate,
    seats,
    price,
    setPrice,
    driverId,
    setDriverId,
    dropOffPoints,
    setDropOffPoints,
    dropOffInput,
    setDropOffInput,
    message,
    error,
    busy,
    submit,
  };
}

export type CreateTripController = ReturnType<typeof useCreateTripController>;
