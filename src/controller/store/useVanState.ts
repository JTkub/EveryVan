import { useEffect, useState } from "react";
import { apiStatus } from "../../services/api";
import type { DataMode } from "../../services/api";
import type {
  Booking,
  Driver,
  SessionUser,
  SystemNotification,
  Transaction,
  Van,
} from "../../types/domain";

/** state กลางของเว็บ และคอยฟังสถานะการเชื่อมต่อ API */
export function useVanState() {
  const [currentUser, setCurrentUser] = useState<SessionUser | null>(null);
  const [pendingOtpUser, setPendingOtpUser] = useState<SessionUser | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [dataMode, setDataMode] = useState<DataMode>(apiStatus.get());

  // DB replication state
  const [drivers, setDrivers] = useState<Driver[]>([]);
  const [vans, setVans] = useState<Van[]>([]);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  const [notifications, setNotifications] = useState<SystemNotification[]>([]);

  useEffect(() => apiStatus.subscribe(setDataMode), []);

  return {
    currentUser,
    setCurrentUser,
    pendingOtpUser,
    setPendingOtpUser,
    token,
    setToken,
    dataMode,
    drivers,
    setDrivers,
    vans,
    setVans,
    bookings,
    setBookings,
    transactions,
    setTransactions,
    notifications,
    setNotifications,
  };
}
