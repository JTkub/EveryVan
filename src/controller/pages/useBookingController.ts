import { useEffect, useState } from "react";
import { useVan } from "../../context/VanContext";
import { bangkokDateInput } from "../../utils/date";
import {
  boardingOptionsFor,
  canTravelBetween,
  dropOffOptionsFor,
} from "../../utils/journey";
import { sortThai } from "../../utils/text/sortThai";
import type { Booking, Van } from "../../types/domain";

/** ขั้นตอนจองตั๋ว: เลือกเที่ยว → ที่นั่ง → ยืนยัน → ชำระเงิน → สำเร็จ */
export function useBookingController(initialVan?: Van) {
  const { vans, boardingPoints, bookTicket, confirmPayment } = useVan();
  const [selectedVan, setSelectedVan] = useState<Van | null>(
    initialVan || null,
  );
  const [seat, setSeat] = useState<number | null>(null);
  const [point, setPoint] = useState(initialVan ? boardingOptionsFor(initialVan, boardingPoints)[0] || "" : boardingPoints[0] || "");
  const [dropOffPoint, setDropOffPoint] = useState(
    initialVan ? dropOffOptionsFor(initialVan, point)[0] || "" : "",
  );
  const [date, setDate] = useState(initialVan?.date || bangkokDateInput());
  const [destinationFilter, setDestinationFilter] = useState("");
  const [boardingFilter, setBoardingFilter] = useState("");
  const [dropOffFilter, setDropOffFilter] = useState("");
  const [step, setStep] = useState(initialVan ? 2 : 1);
  const [booking, setBooking] = useState<Booking | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const filterDropOffOptions = destinationFilter
    ? sortThai([...new Set(vans.filter((van) => van.destination === destinationFilter).flatMap((van) =>
      boardingOptionsFor(van, boardingPoints).filter((stop) => !boardingFilter || stop === boardingFilter).flatMap((stop) => dropOffOptionsFor(van, stop)),
    ))])
    : [];
  const availableVans = vans.filter(
    (v) =>
      canTravelBetween(v, boardingPoints, boardingFilter, dropOffFilter) &&
      (!destinationFilter || v.destination === destinationFilter) &&
      (!v.date || v.date === date),
  );
  const seats = Array.from(
    { length: selectedVan?.capacity || 14 },
    (_, i) => i + 1,
  );
  const boardingOptions = selectedVan ? boardingOptionsFor(selectedVan, boardingPoints) : [];
  const dropOffOptions = selectedVan ? dropOffOptionsFor(selectedVan, point) : [];
  useEffect(() => {
    if (!selectedVan) return;
    const updatedVan = vans.find((van) => van.id === selectedVan.id);
    if (updatedVan) setSelectedVan(updatedVan);
  }, [vans, selectedVan]);
  useEffect(() => {
    if (!selectedVan) return;
    const options = boardingOptionsFor(selectedVan, boardingPoints);
    const nextPoint = options.includes(point) ? point : options[0] || "";
    if (nextPoint !== point) setPoint(nextPoint);
    const dropOffs = nextPoint ? dropOffOptionsFor(selectedVan, nextPoint) : [];
    if (!dropOffs.includes(dropOffPoint)) setDropOffPoint(dropOffs[0] || "");
    if (seat !== null && selectedVan.occupiedSeats.includes(seat)) setSeat(null);
  }, [selectedVan, boardingPoints, point, dropOffPoint, seat]);
  const chooseVan = (v: Van) => {
    setSelectedVan(v);
    setSeat(null);
    const nextPoint = boardingFilter && boardingOptionsFor(v, boardingPoints).includes(boardingFilter) ? boardingFilter : boardingOptionsFor(v, boardingPoints)[0] || "";
    setPoint(nextPoint);
    const dropOffs = dropOffOptionsFor(v, nextPoint);
    setDropOffPoint(dropOffs.includes(dropOffFilter) ? dropOffFilter : dropOffs[0] || "");
    setStep(2);
  };
  const createBooking = async () => {
    if (!selectedVan || seat === null) return;
    if (!point || !dropOffPoint || !canTravelBetween(selectedVan, boardingPoints, point, dropOffPoint)) {
      setError("กรุณาเลือกจุดขึ้นที่รถยังไม่ผ่าน และจุดลงที่อยู่ถัดไปตามเส้นทาง");
      return;
    }
    setBusy(true);
    setError("");
    try {
      const b = await bookTicket(selectedVan.id, seat, point, dropOffPoint, date);
      setBooking(b);
      setStep(4);
    } catch (e) {
      setError(e instanceof Error ? e.message : "ไม่สามารถจองที่นั่งได้");
    } finally {
      setBusy(false);
    }
  };
  const pay = async () => {
    if (!booking) return;
    setBusy(true);
    try {
      await confirmPayment(booking.id);
      setStep(5);
    } catch (e) {
      setError(e instanceof Error ? e.message : "ชำระเงินไม่สำเร็จ");
    } finally {
      setBusy(false);
    }
  };

  return {
    vans,
    boardingPoints,
    selectedVan,
    seat,
    setSeat,
    point,
    setPoint,
    dropOffPoint,
    setDropOffPoint,
    date,
    setDate,
    destinationFilter,
    setDestinationFilter,
    boardingFilter,
    setBoardingFilter,
    dropOffFilter,
    setDropOffFilter,
    step,
    setStep,
    booking,
    busy,
    error,
    filterDropOffOptions,
    availableVans,
    seats,
    boardingOptions,
    dropOffOptions,
    chooseVan,
    createBooking,
    pay,
  };
}

export type BookingController = ReturnType<typeof useBookingController>;
