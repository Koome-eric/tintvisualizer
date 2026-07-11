"use client";

import dynamic from "next/dynamic";
import { StepShell } from "./StepShell";
import { GlassCard } from "../ui/GlassCard";
import { Button } from "../ui/Button";
import { useFunnelStore } from "@/lib/funnelStore";
import { VEHICLE_COLORS } from "@/lib/vehicleData";

const Scene = dynamic(() => import("../three/Scene").then((m) => m.Scene), { ssr: false });

function ScoreBar({ label, value }: { label: string; value: number }) {
  return (
    <div>
      <div className="flex justify-between text-xs mb-1">
        <span className="text-mist uppercase tracking-widest">{label}</span>
        <span className="digital-readout text-volt">{value}</span>
      </div>
      <div className="h-1.5 bg-steel rounded-full overflow-hidden">
        <div className="h-full bg-volt" style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}

export function StepRecommendation() {
  const rec = useFunnelStore((s) => s.recommendation);
  const vehicle = useFunnelStore((s) => s.vehicle);
  const color = useFunnelStore((s) => s.color);
  const tint = useFunnelStore((s) => s.tint);
  const environment = useFunnelStore((s) => s.environment);
  const next = useFunnelStore((s) => s.next);
  const back = useFunnelStore((s) => s.back);

  const paintColor = VEHICLE_COLORS.find((c) => c.id === color)?.hex ?? "#b7bcc4";

  return (
    <StepShell wide>
      <div className="pt-28 pb-16">
        <button onClick={back} className="text-mist text-xs mb-6 hover:text-white">
          ← Back
        </button>
        <h2 className="font-display font-bold text-2xl sm:text-3xl md:text-4xl text-center">
          Your Personalized Recommendation
        </h2>

        <div className="grid lg:grid-cols-[1fr_380px] gap-5 mt-10">
          <div className="rounded-2xl overflow-hidden glass-panel h-[46vh] lg:h-[60vh]">
            <Scene
              paintColor={paintColor}
              tint={tint}
              cameraPreset="front3q"
              environment={environment}
              filePath={vehicle?.filePath}
            />
          </div>

          <GlassCard className="p-6 flex flex-col gap-6">
            <div className="text-center">
              <div className="text-xs text-mist uppercase tracking-widest">Recommended Tint</div>
              <div className="digital-readout text-5xl text-volt mt-1">{rec?.recommendedTint ?? 35}%</div>
              <div className="text-sm text-chrome mt-1">{rec?.recommendedFilm ?? "Ceramic"} Film</div>
            </div>

            <div className="chrome-divider" />

            <div className="flex flex-col gap-4">
              <ScoreBar label="Privacy" value={rec?.privacyScore ?? 70} />
              <ScoreBar label="Heat Rejection" value={rec?.heatRejectionScore ?? 75} />
              <ScoreBar label="UV Protection" value={rec?.uvProtectionScore ?? 95} />
            </div>

            <Button onClick={next} className="w-full mt-2">
              Get My Quote
            </Button>
          </GlassCard>
        </div>
      </div>
    </StepShell>
  );
}
