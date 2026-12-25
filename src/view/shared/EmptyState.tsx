import { BusFront } from "lucide-react";

export function EmptyState({ text }: { text: string }) {
  return (
    <div className="empty-state">
      <BusFront size={26} />
      <p>{text}</p>
    </div>
  );
}
