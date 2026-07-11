"use client";

import { useEffect, useState } from "react";
import { StepShell } from "./StepShell";
import { SelectCard } from "../ui/SelectCard";
import { useFunnelStore } from "@/lib/funnelStore";

type MakeOption = { id: string; label: string };

export function StepVehicleMake() {
  const make = useFunnelStore((s) => s.make);
  const setMake = useFunnelStore((s) => s.setMake);
  const next = useFunnelStore((s) => s.next);
  const [makes, setMakes] = useState<MakeOption[] | null>(null);

  useEffect(() => {
    fetch("/api/car-makes")
      .then((r) => r.json())
      .then(setMakes)
      .catch(() => setMakes([]));
  }, []);

  return (
    <StepShell>
      <div className="pt-20 sm:pt-28 pb-16 px-1">
        <h2 className="font-display font-bold text-2xl sm:text-3xl md:text-4xl text-center">
          What vehicle do you drive?
        </h2>
        <p className="text-mist text-center mt-2">
          Select your manufacturer — we'll show the exact 3D models we have on file.
        </p>

        {!makes ? (
          <p className="text-center text-mist text-sm mt-10 digital-readout">Loading makes…</p>
        ) : makes.length === 0 ? (
          <p className="text-center text-mist text-sm mt-10">No vehicles available yet — run the seed script.</p>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-10">
            {makes.map((m) => (
              <SelectCard
                key={m.id}
                label={m.label}
                selected={make === m.id}
                onClick={() => {
                  setMake(m.id);
                  setTimeout(next, 220);
                }}
              />
            ))}
          </div>
        )}
      </div>
    </StepShell>
  );
}
