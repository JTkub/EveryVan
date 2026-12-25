import { useDashboardController } from "../../controller/pages/useDashboardController";
import { pageTitle } from "../../utils/navigation/pageTitle";
import { CurrentPage } from "./CurrentPage";
import { Sidebar } from "./Sidebar";
import { Topbar } from "./Topbar";

export function DashboardContent() {
  const dashboard = useDashboardController();
  const {
    dataMode,
    active,
    mobileOpen,
    setMobileOpen,
    role,
    navigate,
  } = dashboard;
  return (
    <div className="app-frame">
      <Sidebar
        active={active}
        onChange={navigate}
        mobileOpen={mobileOpen}
        close={() => setMobileOpen(false)}
      />
      {mobileOpen && (
        <button
          className="sidebar-backdrop mobile-only"
          aria-label="ปิดเมนู"
          onClick={() => setMobileOpen(false)}
        />
      )}
      <main className="main-new">
        <Topbar title={pageTitle(active, role)} openMenu={() => setMobileOpen(true)} />
        {dataMode === "offline" && (
          <div className="connection-banner" role="alert">
            ไม่สามารถเชื่อมต่อเซิร์ฟเวอร์ได้ กรุณาตรวจสอบการเชื่อมต่อแล้วลองใหม่
          </div>
        )}
        <div className="content-new">
          <CurrentPage dashboard={dashboard} />
        </div>
      </main>
    </div>
  );
}
