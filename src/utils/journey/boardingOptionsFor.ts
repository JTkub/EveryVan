import { tripStops } from "./tripStops";
import type { Van } from "../../types/domain";

export const boardingOptionsFor = (van: Van, originPoints: string[]): string[] => {
  const stops = tripStops(van);
  if (van.status === "Waiting") {
    const pickups = van.origin === "กรุงเทพฯ" ? [van.origin, ...originPoints] : [van.origin];
    return [...new Set([...pickups, ...stops.slice(0, -1)])].filter((stop) => stop !== van.destination);
  }
  if (van.status !== "Departed" && van.status !== "Travelling") return [];
  const currentIndex = van.currentStop ? stops.indexOf(van.currentStop) : -1;
  // The current stop stays open for pickup until the next arrival is recorded.
  return stops.slice(Math.max(currentIndex, 0), -1);
};
