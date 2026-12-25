import { Menu } from "lucide-react";
import { useTopbarController } from "../../controller/pages/useTopbarController";
import { roleCode, roleLabel } from "../../utils/role";
import { NotificationMenu } from "./NotificationMenu";

export function Topbar({ title, openMenu }: { title: string; openMenu: () => void }) {
  const topbar = useTopbarController();
  const { currentUser } = topbar;
  return (
    <header className="topbar-new">
      <button
        className="icon-button mobile-only"
        aria-label="เปิดเมนู"
        onClick={openMenu}
      >
        <Menu size={21} />
      </button>
      <div>
        <p className="eyebrow">
          EVERYVAN / {roleCode[currentUser?.role || "admin"]}
        </p>
        <h1>{title}</h1>
      </div>
      <div className="top-actions">
        <NotificationMenu topbar={topbar} />
        <div className="top-profile">
          <div className="avatar">
            {currentUser?.profile.name.slice(0, 1) || "E"}
          </div>
          <div className="top-profile-copy">
            <strong>{currentUser?.profile.name || "EveryVan user"}</strong>
            <small>{roleLabel[currentUser?.role || "admin"]}</small>
          </div>
        </div>
      </div>
    </header>
  );
}
