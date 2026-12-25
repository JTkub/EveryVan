import { ChevronLeft, LogOut, ShieldCheck, X } from "lucide-react";
import { useSidebarController } from "../../controller/pages/useSidebarController";
import { Brand } from "./Brand";
import type { NavKey } from "../../types/navigation";

export function Sidebar({
  active,
  onChange,
  mobileOpen,
  close,
}: {
  active: NavKey;
  onChange: (key: NavKey) => void;
  mobileOpen: boolean;
  close: () => void;
}) {
  const { logout, ticketCount, items } = useSidebarController();
  return (
    <aside className={`sidebar-new ${mobileOpen ? "open" : ""}`}>
      <div className="sidebar-head">
        <Brand />
        <button className="icon-button mobile-only" onClick={close}>
          <X size={20} />
        </button>
      </div>
      <div className="workspace">
        <span className="workspace-dot" /> ระบบจองรถตู้{" "}
        <ChevronLeft size={14} />
      </div>
      <nav className="nav-list">
        {items.map(({ key, icon: Icon, label }) => (
          <button
            key={key}
            className={`nav-link ${active === key ? "active" : ""}`}
            onClick={() => {
              onChange(key);
              close();
            }}
          >
            <Icon size={19} />
            <span>{label}</span>
            {key === "tickets" && ticketCount > 0 && (
              <span className="nav-count">{ticketCount}</span>
            )}
          </button>
        ))}
      </nav>
      <div className="sidebar-footer">
        <div className="help-card">
          <ShieldCheck size={18} />
          <div>
            <strong>ต้องการความช่วยเหลือ?</strong>
            <small>ติดต่อศูนย์บริการ EveryVan</small>
          </div>
        </div>
        <button className="nav-link logout" onClick={logout}>
          <LogOut size={18} /> ออกจากระบบ
        </button>
      </div>
    </aside>
  );
}
