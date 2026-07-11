"use client";

import { StepShell } from "./StepShell";
import { SelectCard } from "../ui/SelectCard";
import { Button } from "../ui/Button";
import { GOALS } from "@/lib/vehicleData";
import { useFunnelStore } from "@/lib/funnelStore";

export function StepGoals() {
  const goals = useFunnelStore((s) => s.goals);
  const toggleGoal = useFunnelStore((s) => s.toggleGoal);
  const next = useFunnelStore((s) => s.next);
  const back = useFunnelStore((s) => s.back);

  return (
    <StepShell>
      <div className="pt-20 sm:pt-28 pb-16 px-1">
        <button onClick={back} className="text-mist text-xs mb-6 hover:text-white">
          ← Back
        </button>
        <h2 className="font-display font-bold text-2xl sm:text-3xl md:text-4xl text-center">
          What matters most to you?
        </h2>
        <p className="text-mist text-center mt-2">Select as many as apply.</p>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-10">
          {GOALS.map((g) => (
            <SelectCard
              key={g.id}
              label={g.label}
              selected={goals.includes(g.id)}
              onClick={() => toggleGoal(g.id)}
            />
          ))}
        </div>

        <div className="flex justify-center mt-10">
          <Button onClick={next} disabled={goals.length === 0}>
            Continue
          </Button>
        </div>
      </div>
    </StepShell>
  );
}
