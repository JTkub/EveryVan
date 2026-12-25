import { useState } from "react";
import { useVan } from "../../context/VanContext";
import type { Van } from "../../types/domain";
import type { NavKey } from "../../types/navigation";

/** หน้าที่เปิดอยู่ เมนูมือถือ และเที่ยวรถที่เลือกจากหน้าแรก */
export function useDashboardController() {
  const { currentUser, dataMode } = useVan();
  const [active, setActive] = useState<NavKey>("overview");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [bookingVan, setBookingVan] = useState<Van>();
  const role = currentUser!.role;
  const navigate = (key: NavKey) => {
    if (key === "scanner" && role !== "driver") {
      setActive("overview");
      return;
    }
    if (key !== "book") setBookingVan(undefined);
    setActive(key);
  };
  const chooseTrip = (van: Van) => {
    setBookingVan(van);
    setActive("book");
  };

  return {
    dataMode,
    active,
    setActive,
    mobileOpen,
    setMobileOpen,
    bookingVan,
    setBookingVan,
    role,
    navigate,
    chooseTrip,
  };
}

export type DashboardController = ReturnType<typeof useDashboardController>;
