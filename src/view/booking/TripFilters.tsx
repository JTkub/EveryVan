import { Check } from "lucide-react";
import { bangkokDateInput } from "../../utils/date";
import { boardingOptionsFor } from "../../utils/journey";
import { sortThai } from "../../utils/text/sortThai";
import type { BookingController } from "../../controller/pages/useBookingController";

export function TripFilters({ flow }: { flow: BookingController }) {
  const {
    vans,
    boardingPoints,
    date,
    setDate,
    destinationFilter,
    setDestinationFilter,
    boardingFilter,
    setBoardingFilter,
    dropOffFilter,
    setDropOffFilter,
    filterDropOffOptions,
  } = flow;
  return (
    <div className="search-panel">
      <div className="field">
        <label>จุดขึ้นรถ</label>
        <select value={boardingFilter} onChange={(e) => setBoardingFilter(e.target.value)}>
          <option value="">ทุกจุดขึ้น</option>
          {sortThai([...new Set(vans.flatMap((van) => boardingOptionsFor(van, boardingPoints)))]).map((stop) => <option key={stop}>{stop}</option>)}
        </select>
      </div>
      <div className="field">
        <label>ปลายทาง</label>
        <select
          value={destinationFilter}
          onChange={(e) => { setDestinationFilter(e.target.value); setDropOffFilter(""); }}
        >
          <option value="">ทุกปลายทาง</option>
          {sortThai([...new Set(vans.map((v) => v.destination))]).map((d) => (
            <option key={d} value={d}>
              {d}
            </option>
          ))}
        </select>
      </div>
      <div className="field">
        <label>จุดลงรถย่อย</label>
        <select value={dropOffFilter} disabled={!destinationFilter} onChange={(e) => setDropOffFilter(e.target.value)}>
          <option value="">{destinationFilter ? "ทุกจุดลง" : "เลือกปลายทางก่อน"}</option>
          {filterDropOffOptions.map((stop) => <option key={stop}>{stop}</option>)}
        </select>
      </div>
      <div className="field">
        <label>วันที่เดินทาง</label>
        <input
          type="date"
          min={bangkokDateInput()}
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
      </div>
      <div className="filter-live">
        <Check size={16} /> อัปเดตผลลัพธ์อัตโนมัติ
      </div>
    </div>
  );
}
