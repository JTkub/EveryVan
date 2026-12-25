import { AdminAccountsPage } from "../accounts/AdminAccountsPage";
import { AdminOverview } from "../admin/AdminOverview";
import { BookingPage } from "../booking/BookingPage";
import { DriverOverview } from "../driver/DriverOverview";
import { FinanceOverview } from "../finance/FinanceOverview";
import { ReportsPage } from "../finance/ReportsPage";
import { FollowersPage } from "../followers/FollowersPage";
import { OperationsPage } from "../operations/OperationsPage";
import { PassengerOverview } from "../passenger/PassengerOverview";
import { ProfilePage } from "../profile/ProfilePage";
import { QueueOverview } from "../queue/QueueOverview";
import { ScannerPage } from "../scanner/ScannerPage";
import { TicketsPageV2 } from "../tickets/TicketsPageV2";
import { CreateTripPage } from "../trips/CreateTripPage";
import type { DashboardController } from "../../controller/pages/useDashboardController";

/** เลือกหน้าที่จะแสดงจากเมนูและบทบาท */
export function CurrentPage({ dashboard }: { dashboard: DashboardController }) {
  const {
    active,
    setActive,
    bookingVan,
    setBookingVan,
    role,
    navigate,
    chooseTrip,
  } = dashboard;
  return active === "book" ? (
    <BookingPage
      initialVan={bookingVan}
      onDone={() => {
        setBookingVan(undefined);
        setActive("tickets");
      }}
    />
  ) : active === "tickets" ? (
    <TicketsPageV2 />
  ) : active === "followers" ? (
    <FollowersPage />
  ) : active === "profile" ? (
    <ProfilePage />
  ) : active === "operations" ? (
    <OperationsPage />
  ) : active === "create-trip" ? (
    <CreateTripPage />
  ) : active === "scanner" ? (
    <ScannerPage />
  ) : active === "reports" ? (
    <ReportsPage />
  ) : active === "accounts" ? (
    <AdminAccountsPage />
  ) : role === "passenger" ? (
    <PassengerOverview onNavigate={navigate} onBook={chooseTrip} />
  ) : role === "driver" ? (
    <DriverOverview onNavigate={navigate} />
  ) : role === "accountant" ? (
    <FinanceOverview onNavigate={navigate} />
  ) : role === "staff" || role === "dispatcher" ? (
    <QueueOverview onNavigate={navigate} />
  ) : (
    <AdminOverview onNavigate={navigate} />
  );
}
