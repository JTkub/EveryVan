import type { DataMode } from "../../services/api";
import type {
  Booking,
  Driver,
  SessionUser,
  SystemNotification,
  Transaction,
  UserProfile,
  Van,
} from "../../types/domain";

export interface VanContextType {
  // Session Auth State
  currentUser: SessionUser | null;
  token: string | null;
  dataMode: DataMode;
  login: (username: string, password: string) => Promise<void>;
  pendingOtpUser: SessionUser | null;
  verifyOtp: (code: string) => Promise<void>;
  cancelOtp: () => Promise<void>;
  logout: () => Promise<void>;
  registerUser: (
    username: string,
    password: string,
    role: SessionUser["role"],
    profile: UserProfile,
  ) => Promise<void>;
  updateUserProfile: (updatedProfile: UserProfile) => Promise<void>;
  changeOwnPassword: (
    currentPassword: string,
    newPassword: string,
  ) => Promise<void>;

  // Database States
  drivers: Driver[];
  vans: Van[];
  bookings: Booking[];
  transactions: Transaction[];
  notifications: SystemNotification[];
  boardingPoints: string[];

  // Utility Actions
  addNotification: (message: string, type: SystemNotification["type"]) => void;
  markNotificationsAsRead: () => void;
  bookTicket: (
    vanId: string,
    seatNo: number,
    boardingPoint: string,
    dropOffPoint: string,
    date: string,
  ) => Promise<Booking>;
  confirmPayment: (bookingId: string) => Promise<void>;
  cancelBooking: (bookingId: string) => Promise<void>;
  updateVanStatus: (
    vanId: string,
    status: Van["status"],
    report?: string,
    incidentType?: "breakdown" | "accident",
  ) => Promise<void>;
  updateDepartureTime: (vanId: string, newTime: string) => Promise<void>;
  updateArrivalTime: (vanId: string, newTime: string) => Promise<void>;
  updateCurrentStop: (vanId: string, currentStop: string) => Promise<void>;
  createVanSchedule: (data: {
    origin: string;
    plateNo: string;
    vanType: string;
    capacity: number;
    destination: string;
    dropOffPoints: string[];
    departureTime: string;
    price: number;
    driverId: string;
    date: string;
  }) => Promise<void>;
  addReview: (
    driverId: string,
    bookingId: string,
    rating: number,
    comment: string,
  ) => Promise<void>;
  boardPassenger: (bookingId: string) => Promise<boolean>;
  alightPassenger: (bookingId: string) => Promise<boolean>;
  alightPassengersAtStop: (vanId: string, stop: string) => Promise<number>;
  completeTrip: (vanId: string) => Promise<void>;
  refreshDatabase: () => Promise<void>;
}
