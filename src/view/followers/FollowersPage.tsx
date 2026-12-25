import { useFollowersController } from "../../controller/pages/useFollowersController";
import { FollowerForm } from "./FollowerForm";
import { IncomingRequests } from "./IncomingRequests";
import { OutgoingFollowers } from "./OutgoingFollowers";
import { TrackingList } from "./TrackingList";

export function FollowersPage() {
  const followers = useFollowersController();
  const { currentUser, data, error } = followers;
  return (
    <div className="page-stack">
      <div className="page-intro">
        <div>
          <p className="eyebrow accent">TRAVEL FOLLOWERS</p>
          <h2>ผู้ติดตามการเดินทาง</h2>
          <p className="muted">ให้คนที่ไว้ใจติดตามสถานะรถของคุณหลังตอบรับคำขอ</p>
        </div>
      </div>
      {currentUser?.role === "passenger" && <FollowerForm followers={followers} />}
      {error && <div className="alert error">{error}</div>}
      {!!data.incoming.length && <IncomingRequests followers={followers} />}
      <TrackingList followers={followers} />
      {currentUser?.role === "passenger" && <OutgoingFollowers followers={followers} />}
    </div>
  );
}
