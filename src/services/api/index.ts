import { adminApi } from "./endpoints/admin";
import { authApi } from "./endpoints/auth";
import { bookingsApi } from "./endpoints/bookings";
import { driversApi } from "./endpoints/drivers";
import { followersApi } from "./endpoints/followers";
import { notificationsApi } from "./endpoints/notifications";
import { recurringApi } from "./endpoints/recurring";
import { scannerApi } from "./endpoints/scanner";
import { transactionsApi } from "./endpoints/transactions";
import { vansApi } from "./endpoints/vans";

export { apiStatus, type DataMode } from "./http/dataMode";

export const api = {
  recurring: recurringApi,
  auth: authApi,
  admin: adminApi,
  vans: vansApi,
  bookings: bookingsApi,
  drivers: driversApi,
  scanner: scannerApi,
  notifications: notificationsApi,
  followers: followersApi,
  transactions: transactionsApi,
};
