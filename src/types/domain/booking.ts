export interface Booking {
  id: string;
  vanId: string;
  passengerName: string;
  passengerPhone: string;
  seatNo: number;
  boardingPoint?: string;
  dropOffPoint: string;
  date: string;
  timeSlot: string;
  status: "Pending Payment" | "Paid" | "Boarded" | "Alighted" | "Completed" | "Cancelled";
  createdAt: number;
  unpaidExpiresAt: number;
  paymentSlipUrl?: string;
  checkedInAt?: number;
  ticketId?: number;
  qrCode?: string;
  receiptNo?: string;
  amount?: number;
  origin?: string;
  destination?: string;
  plateNo?: string;
  driverId?: string;
  driverName?: string;
  driverPhoto?: string;
}
