import { BOARDING_POINTS } from "../../utils/journey";
import { addReviewAction } from "../actions/booking/addReview";
import { alightPassengerAction } from "../actions/booking/alightPassenger";
import { alightPassengersAtStopAction } from "../actions/booking/alightPassengersAtStop";
import { boardPassengerAction } from "../actions/booking/boardPassenger";
import { bookTicketAction } from "../actions/booking/bookTicket";
import { cancelBookingAction } from "../actions/booking/cancelBooking";
import { confirmPaymentAction } from "../actions/booking/confirmPayment";
import { addNotificationAction } from "../actions/notification/addNotification";
import {
  markNotificationsAsReadAction,
} from "../actions/notification/markNotificationsAsRead";
import { changeOwnPasswordAction } from "../actions/session/changeOwnPassword";
import { loginAction } from "../actions/session/login";
import { logoutAction } from "../actions/session/logout";
import { registerUserAction } from "../actions/session/registerUser";
import { updateUserProfileAction } from "../actions/session/updateUserProfile";
import { verifyOtpAction } from "../actions/session/verifyOtp";
import { completeTripAction } from "../actions/trip/completeTrip";
import { createVanScheduleAction } from "../actions/trip/createVanSchedule";
import { updateArrivalTimeAction } from "../actions/trip/updateArrivalTime";
import { updateCurrentStopAction } from "../actions/trip/updateCurrentStop";
import { updateDepartureTimeAction } from "../actions/trip/updateDepartureTime";
import { updateVanStatusAction } from "../actions/trip/updateVanStatus";
import { refreshDatabaseAction } from "./refreshDatabase";
import { useDatabasePolling } from "./useDatabasePolling";
import { useNotificationSync } from "./useNotificationSync";
import { useRestoreSession } from "./useRestoreSession";
import { useVanState } from "./useVanState";
import type { VanContextType } from "../../context/VanContext";
import type { VanStore } from "./VanStore";

/** รวม state กับ action ทั้งหมดเป็นค่าที่ useVan() ส่งออก */
export function useVanStore(): VanContextType {
  const state = useVanState();
  useNotificationSync(state);
  const refreshDatabase = refreshDatabaseAction(state);
  useRestoreSession(state, refreshDatabase);
  useDatabasePolling(state, refreshDatabase);

  const store: VanStore = {
    ...state,
    refreshDatabase,
    addNotification: addNotificationAction(state),
  };
  const logout = logoutAction(store);

  return {
    currentUser: state.currentUser,
    token: state.token,
    dataMode: state.dataMode,
    pendingOtpUser: state.pendingOtpUser,
    drivers: state.drivers,
    vans: state.vans,
    bookings: state.bookings,
    transactions: state.transactions,
    notifications: state.notifications,
    boardingPoints: BOARDING_POINTS,
    refreshDatabase,

    login: loginAction(store),
    verifyOtp: verifyOtpAction(store),
    cancelOtp: logout,
    logout,
    registerUser: registerUserAction(store),
    updateUserProfile: updateUserProfileAction(store),
    changeOwnPassword: changeOwnPasswordAction(store),

    addNotification: store.addNotification,
    markNotificationsAsRead: markNotificationsAsReadAction(store),

    bookTicket: bookTicketAction(store),
    confirmPayment: confirmPaymentAction(store),
    cancelBooking: cancelBookingAction(store),
    boardPassenger: boardPassengerAction(store),
    alightPassenger: alightPassengerAction(store),
    alightPassengersAtStop: alightPassengersAtStopAction(store),
    addReview: addReviewAction(store),

    createVanSchedule: createVanScheduleAction(store),
    updateVanStatus: updateVanStatusAction(store),
    updateDepartureTime: updateDepartureTimeAction(store),
    updateArrivalTime: updateArrivalTimeAction(store),
    updateCurrentStop: updateCurrentStopAction(store),
    completeTrip: completeTripAction(store),
  };
}
