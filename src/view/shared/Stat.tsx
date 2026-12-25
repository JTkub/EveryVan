import { BusFront } from "lucide-react";

export function Stat({
  icon: Icon,
  label,
  value,
  note,
  tone = "blue",
}: {
  icon: typeof BusFront;
  label: string;
  value: string | number;
  note: string;
  tone?: string;
}) {
  return (
    <div className="stat-card">
      <div className={`stat-icon ${tone}`}>
        <Icon size={19} />
      </div>
      <div>
        <span>{label}</span>
        <strong>{value}</strong>
        <small>{note}</small>
      </div>
    </div>
  );
}
