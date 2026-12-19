import type { NodeTone } from "@/data/portfolio";

interface MetricBarProps {
  label: string;
  valueText: string;
  delta: string;
  fillPct: number;
  tone?: NodeTone;
}

const barGradient: Record<NodeTone, string> = {
  gold: "from-[#F59E0B] to-[#FDE68A] shadow-[0_0_12px_rgba(245,158,11,0.55)]",
  dual: "from-[#F59E0B] via-[#F9A8D4] to-[#10B981] shadow-[0_0_12px_rgba(249,168,212,0.55)]",
  cyan: "from-[#38BDF8] to-[#7DD3FC] shadow-[0_0_12px_rgba(56,189,248,0.55)]",
  emerald: "from-[#10B981] to-emerald-300 shadow-[0_0_12px_rgba(16,185,129,0.55)]",
};

const deltaBadge: Record<NodeTone, string> = {
  gold: "border-[#F59E0B]/35 bg-[#F59E0B]/12 text-[#FDE68A]",
  dual: "border-[#F9A8D4]/35 bg-[#F9A8D4]/12 text-pink-200",
  cyan: "border-[#38BDF8]/35 bg-[#38BDF8]/12 text-[#7DD3FC]",
  emerald: "border-[#10B981]/35 bg-[#10B981]/12 text-emerald-300",
};

export function MetricBar({
  label,
  valueText,
  delta,
  fillPct,
  tone = "emerald",
}: MetricBarProps) {
  const clamped = Math.max(4, Math.min(100, fillPct));
  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between gap-2 font-mono text-[10px]">
        <span className="text-slate-400 truncate">{label}</span>
        <div className="flex items-center gap-1.5 shrink-0">
          <span className="text-slate-100">{valueText}</span>
          <span
            className={`rounded-full border px-1.5 py-0.5 text-[9px] font-semibold leading-none ${deltaBadge[tone]}`}
          >
            {delta}
          </span>
        </div>
      </div>
      <div className="h-[3px] w-full rounded-full bg-white/[0.08] overflow-hidden">
        <div
          style={{ width: `${clamped}%` }}
          className={`h-full rounded-full bg-gradient-to-r ${barGradient[tone]}`}
        />
      </div>
    </div>
  );
}
