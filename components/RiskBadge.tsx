import { RiskLabel } from "@/lib/types";

const tone: Record<RiskLabel, string> = {
  Low: "bg-emerald-500/20 text-emerald-300 border-emerald-500/40",
  Medium: "bg-amber-500/20 text-amber-300 border-amber-500/40",
  High: "bg-rose-500/20 text-rose-300 border-rose-500/40"
};

export function RiskBadge({ risk }: { risk: RiskLabel }) {
  const label = risk === "Low" ? "저위험" : risk === "Medium" ? "중위험" : "고위험";
  return (
    <span className={`rounded-md border px-2 py-1 text-xs font-medium ${tone[risk]}`}>
      {label}
    </span>
  );
}
