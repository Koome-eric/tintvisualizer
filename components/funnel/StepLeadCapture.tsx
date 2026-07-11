"use client";

import { useState } from "react";
import { StepShell } from "./StepShell";
import { GlassCard } from "../ui/GlassCard";
import { Button } from "../ui/Button";
import { useFunnelStore } from "@/lib/funnelStore";

export function StepLeadCapture() {
  const store = useFunnelStore();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const canSubmit = store.firstName && store.lastName && store.email && store.phone;

  async function handleSubmit() {
    if (!canSubmit) return;
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName: store.firstName,
          lastName: store.lastName,
          email: store.email,
          phone: store.phone,
          vehicleMake: store.make,
          vehicle: store.vehicle,
          vehicleColor: store.color,
          tint: store.tint,
          goals: store.goals,
          timeline: store.timeline,
          recommendation: store.recommendation,
        }),
      });
      if (!res.ok) throw new Error("Request failed");
      const data = await res.json();
      store.setLeadId(data.id);
      store.next();
    } catch (e) {
      setError("Something went wrong submitting your info. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <StepShell>
      <div className="pt-20 sm:pt-28 pb-16 px-1">
        <h2 className="font-display font-bold text-2xl sm:text-3xl md:text-4xl text-center">
          Get Your Personalized Tint Quote
        </h2>
        <p className="text-mist text-center mt-2">
          We'll send your exact configuration and pricing — no spam, ever.
        </p>

        <GlassCard className="p-6 mt-8 flex flex-col gap-4">
          <div className="grid grid-cols-2 gap-3">
            <input
              placeholder="First Name"
              value={store.firstName}
              onChange={(e) => store.setContact({ firstName: e.target.value })}
              className="focus-ring bg-graphite border border-chrome/10 rounded-lg px-4 py-3 text-sm"
            />
            <input
              placeholder="Last Name"
              value={store.lastName}
              onChange={(e) => store.setContact({ lastName: e.target.value })}
              className="focus-ring bg-graphite border border-chrome/10 rounded-lg px-4 py-3 text-sm"
            />
          </div>
          <input
            placeholder="Email"
            type="email"
            value={store.email}
            onChange={(e) => store.setContact({ email: e.target.value })}
            className="focus-ring bg-graphite border border-chrome/10 rounded-lg px-4 py-3 text-sm"
          />
          <input
            placeholder="Phone"
            type="tel"
            value={store.phone}
            onChange={(e) => store.setContact({ phone: e.target.value })}
            className="focus-ring bg-graphite border border-chrome/10 rounded-lg px-4 py-3 text-sm"
          />

          {error && <p className="text-amber text-xs">{error}</p>}

          <Button onClick={handleSubmit} disabled={!canSubmit || submitting} className="mt-2">
            {submitting ? "Submitting…" : "Get My Quote"}
          </Button>
          <p className="text-[11px] text-mist text-center">
            By submitting, you agree to be contacted about your quote. No obligation.
          </p>
        </GlassCard>
      </div>
    </StepShell>
  );
}
