import type { Van } from "../../types/domain";

/** Stops share pickup/drop-off roles; the final destination is always last. */
export const tripStops = (van: Van): string[] => [
  ...new Set((van.dropOffPoints || []).map((stop) => stop.trim()).filter((stop) => stop && stop !== van.destination && stop !== van.origin)),
  van.destination,
];
