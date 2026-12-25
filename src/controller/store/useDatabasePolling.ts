import { useEffect } from "react";
import type { VanState, VanStore } from "./VanStore";

/** โหลดข้อมูลใหม่ทุก 5 วินาทีระหว่างล็อกอิน */
export function useDatabasePolling(
  { currentUser }: VanState,
  refreshDatabase: VanStore["refreshDatabase"],
) {
  useEffect(() => {
    if (!currentUser) return;
    // Poll frequently so released seats are reflected for every open client.
    const interval = setInterval(refreshDatabase, 5000);
    return () => clearInterval(interval);
    // oxlint-disable-next-line react-hooks/exhaustive-deps -- refreshDatabase is rebuilt every render; adding it would restart the timer.
  }, [currentUser]);
}
