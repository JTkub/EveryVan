import { alightBooking } from "./alightBooking";
import { alightStop } from "./alightStop";
import { boardBooking } from "./boardBooking";
import { cancelBooking } from "./cancelBooking";
import { createBooking } from "./createBooking";
import { listBookings } from "./listBookings";
import { payBooking } from "./payBooking";

export const bookingsApi = {
  list: listBookings,
  create: createBooking,
  pay: payBooking,
  cancel: cancelBooking,
  board: boardBooking,
  alight: alightBooking,
  alightStop,
};
