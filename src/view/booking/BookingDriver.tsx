import { useVan } from "../../context/VanContext";
import type { Van } from "../../types/domain";

export function BookingDriver({ selectedVan }: { selectedVan: Van }) {
  const { drivers } = useVan();
  const driver = drivers.find((item) => item.id === selectedVan.driverId);
  return (
    <div className="booking-driver">
      {driver?.avatar ? (
        <img src={driver.avatar} alt={`รูปของ ${driver.name}`} />
      ) : (
        <span className="avatar small">{driver?.name.slice(0, 1) || "-"}</span>
      )}
      <span>คนขับรถ: <strong>{driver?.name || "กำลังระบุคนขับ"}</strong></span>
      <span className="seat-capacity">รถ {selectedVan.vanType} · {selectedVan.capacity} ที่นั่ง</span>
    </div>
  );
}
