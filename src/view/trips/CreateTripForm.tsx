import { ArrowRight } from "lucide-react";
import { useCreateTripController } from "../../controller/pages/useCreateTripController";
import { bangkokDateTimeInput } from "../../utils/date";
import { VEHICLE_CAPACITIES } from "../../utils/vehicle";
import { DropOffPointsField } from "./DropOffPointsField";

export function CreateTripForm() {
  const trip = useCreateTripController();
  const {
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
    message,
    error,
    busy,
    submit,
  } = trip;
  return (
    <form className="card-panel trip-form" onSubmit={submit}>
      <h3>เพิ่มเที่ยวรถเฉพาะวัน</h3>
      {error && <div className="alert error">{error}</div>}
      {message && <div className="scan-result valid">{message}</div>}
      <div className="form-grid">
        <div className="field">
          <label htmlFor="trip-origin">ต้นทาง</label>
          <input id="trip-origin" value={origin} onChange={(e) => setOrigin(e.target.value)} required maxLength={150} placeholder="เช่น พัทยา" />
        </div>
        <div className="field">
          <label htmlFor="trip-destination">ปลายทาง</label>
          <input
            id="trip-destination"
            maxLength={150}
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            required
          />
        </div>
        <DropOffPointsField trip={trip} />
        <div className="field">
          <label>เวลาออกเดินทาง</label>
          <input
            type="datetime-local"
            min={bangkokDateTimeInput()}
            value={departure}
            onChange={(e) => setDeparture(e.target.value)}
            required
          />
        </div>
        <div className="field">
          <label>ประเภทรถ</label>
          <select
            value={vehicle}
            onChange={(e) => setVehicle(e.target.value)}
          >
            {Object.entries(VEHICLE_CAPACITIES).map(([type, capacity]) => (
              <option value={type} key={type}>
                {type} ({capacity} ที่นั่ง)
              </option>
            ))}
          </select>
        </div>
        <div className="field">
          <label>ทะเบียนรถ</label>
          <input
            placeholder="เช่น 10-1234 กรุงเทพฯ"
            value={plate}
            onChange={(e) => setPlate(e.target.value)}
            required
          />
        </div>
        <div className="field">
          <label>จำนวนที่นั่ง</label>
          <input
            type="number"
            value={seats}
            readOnly
          />
          <small className="field-hint">กำหนดตามประเภทรถที่เลือกโดยอัตโนมัติ</small>
        </div>
        <div className="field">
          <label>ค่าโดยสารต่อที่นั่ง (บาท)</label>
          <input
            type="number"
            min="0"
            step="1"
            value={price}
            onChange={(e) => setPrice(Number(e.target.value))}
            required
          />
        </div>
        <div className="field">
          <label>คนขับรถ</label>
          <select
            value={driverId}
            onChange={(e) => setDriverId(e.target.value)}
            required
          >
            <option value="">เลือกคนขับ</option>
            {drivers.map((d) => (
              <option value={d.id} key={d.id}>
                {d.name}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div className="form-actions">
        <button className="btn primary" disabled={!driverId || !origin.trim() || !destination.trim() || origin.trim() === destination.trim() || !dropOffPoints.length || busy}>
          {busy ? "กำลังบันทึก..." : "บันทึกเที่ยวรถ"}{" "}
          <ArrowRight size={16} />
        </button>
      </div>
    </form>
  );
}
