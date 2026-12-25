import { useBookingController } from "../../controller/pages/useBookingController";
import { BookingHeader } from "./BookingHeader";
import { ConfirmStep } from "./ConfirmStep";
import { PaymentStep } from "./PaymentStep";
import { SeatStep } from "./SeatStep";
import { SuccessStep } from "./SuccessStep";
import { TripSearchStep } from "./TripSearchStep";
import type { Van } from "../../types/domain";

export function BookingPage({
  initialVan,
  onDone,
}: {
  initialVan?: Van;
  onDone: () => void;
}) {
  const flow = useBookingController(initialVan);
  const { selectedVan, seat, step, booking, error } = flow;
  return (
    <div className="page-stack">
      <BookingHeader step={step} />
      {error && <div className="alert error">{error}</div>}
      {step === 1 && <TripSearchStep flow={flow} />}
      {step === 2 && selectedVan && <SeatStep flow={flow} selectedVan={selectedVan} />}
      {step === 3 && selectedVan && seat && (
        <ConfirmStep flow={flow} selectedVan={selectedVan} />
      )}
      {step === 4 && booking && <PaymentStep flow={flow} booking={booking} />}
      {step === 5 && booking && <SuccessStep booking={booking} onDone={onDone} />}
    </div>
  );
}
