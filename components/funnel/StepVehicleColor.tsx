"use client";

import { StepShell } from "./StepShell";
import { SelectCard } from "../ui/SelectCard";
import { VEHICLE_COLORS } from "@/lib/vehicleData";
import { useFunnelStore } from "@/lib/funnelStore";

export function StepVehicleColor() {
  const color = useFunnelStore((s) => s.color);
  const setColor = useFunnelStore((s) => s.setColor);
  const next = useFunnelStore((s) => s.next);
  const back = useFunnelStore((s) => s.back);

  return (
    <StepShell>
      <div className="pt-20 sm:pt-28 pb-16 px-1">
        <button onClick={back} className="text-mist text-xs mb-6 hover:text-white">
          ← Back
        </button>
        <h2 className="font-display font-bold text-2xl sm:text-3xl md:text-4xl text-center">
          Choose your current vehicle color.
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-10">
          {VEHICLE_COLORS.map((c) => (
            <SelectCard
              key={c.id}
              label={c.label}
              swatch={c.hex}
              selected={color === c.id}
              onClick={() => {
                setColor(c.id);
                setTimeout(next, 220);
              }}
            />
          ))}
        </div>
      </div>
    </StepShell>
  );
}
