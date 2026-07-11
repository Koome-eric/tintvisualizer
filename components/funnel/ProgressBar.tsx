"use client";

import { STEP_ORDER, useFunnelStore } from "@/lib/funnelStore";

export function ProgressBar() {
  const stepIndex = useFunnelStore((s) => s.stepIndex);

  const total = STEP_ORDER.length - 1;
  const current = stepIndex;
  const pct = Math.round((current / total) * 100);

  return (
    <div className="fixed top-0 left-0 right-0 z-40 px-6 pt-5">
      <div className="max-w-3xl mx-auto flex items-center gap-4">
        <span className="digital-readout text-xs text-mist">
          {String(current).padStart(2, "0")} / {String(total).padStart(2, "0")}
        </span>
        <div className="flex-1 h-[3px] bg-steel/60 rounded-full overflow-hidden">
          <div
            className="h-full bg-volt transition-all duration-500 ease-out"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>
    </div>
  );
}
