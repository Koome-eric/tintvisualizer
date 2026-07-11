"use client";

import { StepShell } from "./StepShell";
import { SelectCard } from "../ui/SelectCard";
import { TIMELINES } from "@/lib/vehicleData";
import { useFunnelStore } from "@/lib/funnelStore";

export function StepTimeline() {
  const timeline = useFunnelStore((s) => s.timeline);
  const setTimeline = useFunnelStore((s) => s.setTimeline);
  const next = useFunnelStore((s) => s.next);
  const back = useFunnelStore((s) => s.back);
  const computeRecommendation = useFunnelStore((s) => s.computeRecommendation);

  return (
    <StepShell>
      <div className="pt-20 sm:pt-28 pb-16 px-1">
        <button onClick={back} className="text-mist text-xs mb-6 hover:text-white">
          ← Back
        </button>
        <h2 className="font-display font-bold text-2xl sm:text-3xl md:text-4xl text-center">
          When would you like installation?
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-10">
          {TIMELINES.map((t) => (
            <SelectCard
              key={t.id}
              label={t.label}
              selected={timeline === t.id}
              onClick={() => {
                setTimeline(t.id);
                computeRecommendation();
                setTimeout(next, 220);
              }}
            />
          ))}
        </div>
      </div>
    </StepShell>
  );
}
