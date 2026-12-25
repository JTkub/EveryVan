import type { FollowersController } from "../../controller/pages/useFollowersController";

export function IncomingRequests({ followers }: { followers: FollowersController }) {
  const { data, respond } = followers;
  return (
    <section className="card-panel">
      <h3>คำขอที่รอการตอบรับ</h3>
      {data.incoming.map((item) => (
        <div className="passenger-row" key={item.id}>
          <div className="avatar small">{item.name.slice(0, 1)}</div>
          <div>
            <strong>{item.name}</strong>
            <small>{item.relationship} · {item.phone}</small>
          </div>
          <button className="btn small primary" onClick={() => void respond(item.id, "accepted")}>Accept</button>
          <button className="btn small outline" onClick={() => void respond(item.id, "denied")}>Deny</button>
        </div>
      ))}
    </section>
  );
}
