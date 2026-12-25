import { partsInBangkok } from "./partsInBangkok";

export const bangkokDateInput = (value = new Date()) => {
  const part = partsInBangkok(value, {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });
  return `${part("year")}-${part("month")}-${part("day")}`;
};
