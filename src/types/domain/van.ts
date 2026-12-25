export interface Van {
  id: string;
  plateNo: string;
  vanType: string;
  capacity: number;
  status: "Waiting" | "Travelling" | "Departed" | "Accident" | "Completed";
  origin: string;
  destination: string;
  /** จุดรับ–ส่งที่ผู้จัดคิวกำหนดตามลำดับเส้นทาง */
  dropOffPoints?: string[];
  departureTime: string;
  arrivalTime?: string;
  price: number;
  driverId: string;
  occupiedSeats: number[];
  pendingSeats?: number[];
  accidentReport?: string;
  date?: string;
  currentStop?: string;
  currentStopUpdatedAt?: string;
  recurringId?: number;
  scheduleOverride?: boolean;
}
