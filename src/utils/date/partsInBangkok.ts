export const partsInBangkok = (
  value: Date,
  options: Intl.DateTimeFormatOptions,
) => {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Bangkok",
    ...options,
  }).formatToParts(value);
  return (type: Intl.DateTimeFormatPartTypes) =>
    parts.find((part) => part.type === type)?.value || "";
};
