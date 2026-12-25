export const thaiDate = (value?: string) =>
  value
    ? new Date(`${value}T00:00:00+07:00`).toLocaleDateString("th-TH", {
        timeZone: "Asia/Bangkok",
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : "วันนี้";
