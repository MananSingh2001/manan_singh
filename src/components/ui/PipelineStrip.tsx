import { Fragment } from "react";

interface PipelineStripProps {
  steps: string[];
  accent?: "gold" | "cyan" | "emerald" | "pink";
}

const accentArrow = {
  gold: "text-[#F59E0B]",
  cyan: "text-[#38BDF8]",
  emerald: "text-[#10B981]",
  pink: "text-[#F9A8D4]",
};

export function PipelineStrip({ steps, accent = "gold" }: PipelineStripProps) {
  return (
    <div className="rounded-lg border border-white/[0.08] bg-white/[0.025] px-2.5 py-1.5 font-mono text-[9.5px] sm:text-[10px] leading-relaxed text-slate-200/92 flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
      {steps.map((step, idx) => (
        <Fragment key={step}>
          <span>{step}</span>
          {idx < steps.length - 1 && (
            <span aria-hidden="true" className={`${accentArrow[accent]} select-none`}>
              →
            </span>
          )}
        </Fragment>
      ))}
    </div>
  );
}
