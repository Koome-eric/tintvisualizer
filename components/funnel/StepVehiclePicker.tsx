"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { StepShell } from "./StepShell";
import { useFunnelStore } from "@/lib/funnelStore";
import { CarAssetDTO } from "@/lib/carCatalog";

export function StepVehiclePicker() {
  const make = useFunnelStore((s) => s.make);
  const vehicle = useFunnelStore((s) => s.vehicle);
  const setVehicle = useFunnelStore((s) => s.setVehicle);
  const next = useFunnelStore((s) => s.next);
  const back = useFunnelStore((s) => s.back);
  const [options, setOptions] = useState<CarAssetDTO[] | null>(null);

  useEffect(() => {
    if (!make) return;
    setOptions(null);
    fetch(`/api/car-models?make=${make}`)
      .then((r) => r.json())
      .then(setOptions)
      .catch(() => setOptions([]));
  }, [make]);

  return (
    <StepShell>
      <div className="pt-20 sm:pt-28 pb-16 px-1">
        <button onClick={back} className="text-mist text-xs mb-6 hover:text-white">
          ← Back
        </button>
        <h2 className="font-display font-bold text-2xl sm:text-3xl md:text-4xl text-center">
          Which model?
        </h2>
        <p className="text-mist text-center mt-2">
          Only 3D models we actually have on file are shown here.
        </p>

        {!options ? (
          <p className="text-center text-mist text-sm mt-10 digital-readout">Loading models…</p>
        ) : options.length === 0 ? (
          <p className="text-center text-mist text-sm mt-10">
            No 3D models available for this make yet.
          </p>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-10">
            {options.map((o) => (
              <motion.button
                key={o.id}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => {
                  setVehicle(o);
                  setTimeout(next, 220);
                }}
                className={`focus-ring glass-panel rounded-xl px-5 py-4 text-left transition-colors ${
                  vehicle?.id === o.id ? "border-volt/70 shadow-volt" : "hover:border-chrome/25"
                }`}
              >
                <div className="font-medium text-white">{o.label}</div>
                <div className="text-xs text-mist mt-0.5">{o.year ?? "—"}</div>
                <div className="text-[10px] text-mist/70 mt-2">
                  3D: {o.author} · {o.licenseType}
                </div>
              </motion.button>
            ))}
          </div>
        )}
      </div>
    </StepShell>
  );
}
