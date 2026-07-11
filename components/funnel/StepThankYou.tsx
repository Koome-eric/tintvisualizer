"use client";

import { StepShell } from "./StepShell";
import { GlassCard } from "../ui/GlassCard";
import { Button } from "../ui/Button";
import { useFunnelStore } from "@/lib/funnelStore";
import { VEHICLE_COLORS } from "@/lib/vehicleData";

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between py-2.5 border-b border-white/5 last:border-0">
      <span className="text-mist text-sm">{label}</span>
      <span className="text-sm font-medium">{value}</span>
    </div>
  );
}

export function StepThankYou() {
  const s = useFunnelStore();
  const colorLabel = VEHICLE_COLORS.find((c) => c.id === s.color)?.label ?? "—";
  const vehicleName = s.vehicle ? `${s.vehicle.makeLabel} ${s.vehicle.label}` : "—";

  async function handleShare() {
    const text = `My TintVision config: ${vehicleName} (${s.vehicle?.year ?? "—"}) — ${colorLabel}, ${s.recommendation?.recommendedTint ?? "—"}% ${s.recommendation?.recommendedFilm ?? ""} film.`;
    if (navigator.share) {
      await navigator.share({ title: "My TintVision Configuration", text });
    } else {
      await navigator.clipboard.writeText(text);
    }
  }

  return (
    <StepShell>
      <div className="pt-20 sm:pt-28 pb-16 px-1 text-center">
        <span className="digital-readout text-xs tracking-[0.3em] text-volt uppercase">
          Appointment Requested
        </span>
        <h2 className="font-display font-bold text-2xl sm:text-3xl md:text-4xl mt-3">You're all set.</h2>
        <p className="text-mist mt-2">We'll confirm your appointment shortly by phone or email.</p>

        <GlassCard className="p-6 mt-8 text-left">
          <Row label="Vehicle" value={vehicleName} />
          <Row label="Year" value={s.vehicle?.year ?? "—"} />
          <Row label="Color" value={colorLabel} />
          <Row
            label="Tint Setup"
            value={`Front ${s.tint.frontWindow}% / Rear ${s.tint.rearWindow}% / Windshield ${s.tint.windshield}%`}
          />
          <Row label="Recommended Product" value={s.recommendation?.recommendedFilm ?? "—"} />
          <Row label="Appointment" value={s.appointmentAt ?? "—"} />
          <Row
            label="3D Model Credit"
            value={s.vehicle ? `${s.vehicle.author} (${s.vehicle.licenseType})` : "—"}
          />
        </GlassCard>

        <Button onClick={handleShare} variant="secondary" className="mt-8">
          Share My Configuration
        </Button>
      </div>
    </StepShell>
  );
}
