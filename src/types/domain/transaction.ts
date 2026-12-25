export interface Transaction {
  id: string;
  bookingId: string;
  passengerName: string;
  amount: number;
  status: "Success" | "Pending" | "Cancelled";
  date: string;
  time: string;
  receiptNo?: string;
}
