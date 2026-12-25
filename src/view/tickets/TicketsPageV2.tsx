import { Ticket } from "lucide-react";
import { useTicketsController } from "../../controller/pages/useTicketsController";
import { EmptyState } from "../shared/EmptyState";
import { TicketCard } from "./TicketCard";

export function TicketsPageV2() {
  const tickets = useTicketsController();
  const { mine } = tickets;
  return (
    <div className="page-stack">
      <div className="page-intro">
        <div>
          <p className="eyebrow accent">MY TICKETS</p>
          <h2>ตั๋วของฉัน</h2>
          <p className="muted">
            แสดงตั๋วอิเล็กทรอนิกส์ สถานะชำระเงิน และใบเสร็จ
          </p>
        </div>
        <div className="filter-chip">
          <Ticket size={15} /> {mine.length} รายการ
        </div>
      </div>
      <div className="ticket-list">
        {mine.map((b) => (
          <TicketCard key={b.id} tickets={tickets} b={b} />
        ))}
        {mine.length === 0 && <EmptyState text="ยังไม่มีตั๋วในบัญชีของคุณ" />}
      </div>
    </div>
  );
}
