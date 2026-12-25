import { completeTrip } from "./completeTrip";
import { createVan } from "./createVan";
import { listVans } from "./listVans";
import { reportIncident } from "./reportIncident";
import { updateArrivalTime } from "./updateArrivalTime";
import { updateDepartureTime } from "./updateDepartureTime";
import { updateLocation } from "./updateLocation";
import { updateStatus } from "./updateStatus";

export const vansApi = {
  list: listVans,
  updateStatus,
  updateLocation,
  updateDepartureTime,
  updateArrivalTime,
  completeTrip,
  reportIncident,
  create: createVan,
};
