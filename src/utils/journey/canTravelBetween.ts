import { boardingOptionsFor } from "./boardingOptionsFor";
import { dropOffOptionsFor } from "./dropOffOptionsFor";
import type { Van } from "../../types/domain";

export const canTravelBetween = (van: Van, originPoints: string[], boardingPoint: string, dropOffPoint: string): boolean =>
  boardingOptionsFor(van, originPoints).some((stop) =>
    (!boardingPoint || stop === boardingPoint) &&
    (!dropOffPoint || dropOffOptionsFor(van, stop).includes(dropOffPoint)),
  );
