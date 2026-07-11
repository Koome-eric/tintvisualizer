"use client";

import dynamic from "next/dynamic";
import { useFunnelStore, CameraPreset, Environment } from "@/lib/funnelStore";
import { TINT_PRESETS, TINT_ZONES } from "@/lib/tintPresets";
import { VEHICLE_COLORS } from "@/lib/vehicleData";
import { TintSlider } from "../ui/TintSlider";
import { GlassCard } from "../ui/GlassCard";
import { Button } from "../ui/Button";

// Scene uses <Canvas> / WebGL — keep it client-only and code-split.
const Scene = dynamic(() => import("../three/Scene").then((m) => m.Scene), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center text-mist digital-readout text-sm">
      Loading vehicle…
    </div>
  ),
});

const CAMERA_BUTTONS: { id: CameraPreset; label: string }[] = [
  { id: "front", label: "Front" },
  { id: "front3q", label: "Front 3/4" },
  { id: "side", label: "Side" },
  { id: "rear3q", label: "Rear 3/4" },
  { id: "rear", label: "Rear" },
  { id: "top", label: "Top" },
  { id: "driver", label: "Driver" },
  { id: "passenger", label: "Passenger" },
  { id: "dashboard", label: "Dashboard" },
];

const ENV_BUTTONS: { id: Environment; label: string }[] = [
  { id: "studio", label: "Studio" },
  { id: "showroom", label: "Showroom" },
  { id: "daylight", label: "Daylight" },
  { id: "sunset", label: "Sunset" },
  { id: "night", label: "Night" },
];

export function StepConfigurator() {
  const vehicle = useFunnelStore((s) => s.vehicle);
  const color = useFunnelStore((s) => s.color);
  const tint = useFunnelStore((s) => s.tint);
  const setTintZone = useFunnelStore((s) => s.setTintZone);
  const applyTintPreset = useFunnelStore((s) => s.applyTintPreset);
  const cameraPreset = useFunnelStore((s) => s.cameraPreset);
  const setCameraPreset = useFunnelStore((s) => s.setCameraPreset);
  const environment = useFunnelStore((s) => s.environment);
  const setEnvironment = useFunnelStore((s) => s.setEnvironment);
  const next = useFunnelStore((s) => s.next);
  const back = useFunnelStore((s) => s.back);

  const paintColor = VEHICLE_COLORS.find((c) => c.id === color)?.hex ?? "#b7bcc4";

  return (
    <div className="min-h-screen pt-20 sm:pt-24 pb-8 px-3 sm:px-6 md:px-8 max-w-[1600px] mx-auto">
      {/* Header: back button absolutely positioned so the title stays truly
          centered regardless of "← Back" width or screen size. */}
      <div className="relative flex items-center justify-center mb-3 sm:mb-4 min-h-[32px]">
        <button
          onClick={back}
          className="absolute left-0 text-mist text-xs hover:text-white whitespace-nowrap"
        >
          ← Back
        </button>
        <h2 className="font-display font-bold text-lg sm:text-2xl md:text-3xl text-center px-14 sm:px-20 truncate">
          Your Vehicle Is Ready
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-4 sm:gap-5">
        {/* 3D VIEWPORT */}
        <div className="relative rounded-2xl overflow-hidden glass-panel h-[48vh] sm:h-[58vh] lg:h-[74vh]">
          <Scene
            paintColor={paintColor}
            tint={tint}
            cameraPreset={cameraPreset}
            environment={environment}
            filePath={vehicle?.filePath}
          />

          {vehicle && (
            <div className="absolute top-2 sm:top-4 left-2 sm:left-4 text-[9px] sm:text-[10px] text-mist/80 bg-onyx/50 rounded-full px-2.5 sm:px-3 py-1 max-w-[55%] truncate">
              3D model: {vehicle.label} by {vehicle.author} · {vehicle.licenseType}
            </div>
          )}

          {/* Camera preset controls — horizontally scrollable strip on
              mobile so it never covers most of the car; wraps normally
              once there's enough width. */}
          <div className="absolute bottom-2 sm:bottom-4 left-2 sm:left-4 right-2 sm:right-4 flex gap-1.5 sm:gap-2 overflow-x-auto sm:flex-wrap no-scrollbar pb-1">
            {CAMERA_BUTTONS.map((c) => (
              <button
                key={c.id}
                onClick={() => setCameraPreset(c.id)}
                className={`focus-ring shrink-0 text-[11px] sm:text-xs px-2.5 sm:px-3 py-1.5 rounded-full border transition-colors ${
                  cameraPreset === c.id
                    ? "bg-volt border-volt text-white"
                    : "bg-onyx/60 border-chrome/15 text-mist hover:text-white"
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>

          {/* Environment switch, overlaid top-right */}
          <div className="absolute top-2 sm:top-4 right-2 sm:right-4 flex flex-col gap-1 sm:gap-1.5 items-end">
            {ENV_BUTTONS.map((e) => (
              <button
                key={e.id}
                onClick={() => setEnvironment(e.id)}
                className={`focus-ring text-[10px] sm:text-xs px-2.5 sm:px-3 py-1 rounded-full border transition-colors ${
                  environment === e.id
                    ? "bg-white/90 text-onyx border-white"
                    : "bg-onyx/50 border-chrome/15 text-mist hover:text-white"
                }`}
              >
                {e.label}
              </button>
            ))}
          </div>
        </div>

        {/* TINT CONTROL PANEL */}
        <GlassCard className="p-4 sm:p-5 flex flex-col gap-5 sm:gap-6">
          <div>
            <h3 className="font-display font-semibold text-base sm:text-lg">Tint Controls</h3>
            <p className="text-xs text-mist mt-1">
              Adjust each zone independently, or apply a preset below.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {TINT_PRESETS.map((p) => (
              <button
                key={p.id}
                onClick={() => applyTintPreset(p.vlt)}
                className="focus-ring text-xs px-3 py-1.5 rounded-full bg-steel/60 border border-chrome/10 hover:bg-steel text-chrome"
              >
                {p.label}
              </button>
            ))}
          </div>

          <div className="chrome-divider" />

          <div className="flex flex-col gap-5">
            {TINT_ZONES.map((z) => (
              <TintSlider
                key={z.key}
                label={z.label}
                value={tint[z.key]}
                onChange={(v) => setTintZone(z.key, v)}
              />
            ))}
          </div>

          <div className="chrome-divider" />

          <Button onClick={next} className="w-full">
            Continue
          </Button>
        </GlassCard>
      </div>
    </div>
  );
}
