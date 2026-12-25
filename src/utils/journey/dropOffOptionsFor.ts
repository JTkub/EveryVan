import { tripStops } from "./tripStops";
import type { Van } from "../../types/domain";

export const dropOffOptionsFor = (van: Van, boardingPoint: string): string[] => {
  const stops = tripStops(van);
  return stops.slice(stops.indexOf(boardingPoint) + 1);
};
