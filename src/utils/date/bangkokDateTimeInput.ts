import { partsInBangkok } from "./partsInBangkok";

export const bangkokDateTimeInput = (value = new Date()) => {
  const part = partsInBangkok(value, {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  });
  return `${part("year")}-${part("month")}-${part("day")}T${part("hour")}:${part("minute")}`;
};
