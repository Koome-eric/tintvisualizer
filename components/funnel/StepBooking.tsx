"use client";

import { useMemo, useState } from "react";
import { StepShell } from "./StepShell";
import { GlassCard } from "../ui/GlassCard";
import { Button } from "../ui/Button";
import { useFunnelStore } from "@/lib/funnelStore";

const TIMES = ["9:00 AM", "10:30 AM", "12:00 PM", "1:30 PM", "3:00 PM", "4:30 PM"];

function nextBusinessDays(count: number) {
  const days: Date[] = [];
  const d = new Date();
  d.setDate(d.getDate() + 1);
  while (days.length < count) {
    if (d.getDay() !== 0 && d.getDay() !== 6) days.push(new Date(d));
    d.setDate(d.getDate() + 1);
  }
  return days;
}

export function StepBooking() {
  const leadId = useFunnelStore((s) => s.leadId);
  const setAppointmentAt = useFunnelStore((s) => s.setAppointmentAt);
  const next = useFunnelStore((s) => s.next);
  const days = useMemo(() => nextBusinessDays(6), []);
  const [selectedDay, setSelectedDay] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleBook() {
    if (!selectedDay || !selectedTime) return;
    setSubmitting(true);
    const iso = `${selectedDay.toISOString().slice(0, 10)} ${selectedTime}`;
    try {
      if (leadId) {
        await fetch("/api/appointments", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ leadId, scheduledAt: `${selectedDay.toISOString().slice(0, 10)}T00:00:00`, label: selectedTime }),
        });
      }
      setAppointmentAt(iso);
      next();
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <StepShell>
      <div className="pt-20 sm:pt-28 pb-16 px-1">
        <h2 className="font-display font-bold text-2xl sm:text-3xl md:text-4xl text-center">
          Reserve Your Installation
        </h2>
        <p className="text-mist text-center mt-2">Pick a day and time that works for you.</p>

        <GlassCard className="p-6 mt-8">
          <div className="text-xs uppercase tracking-widest text-mist mb-3">Select a day</div>
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
            {days.map((d) => (
              <button
                key={d.toDateString()}
                onClick={() => setSelectedDay(d)}
                className={`focus-ring rounded-lg py-2.5 text-xs border ${
                  selectedDay?.toDateString() === d.toDateString()
                    ? "bg-volt border-volt text-white"
                    : "bg-graphite border-chrome/10 text-mist hover:text-white"
                }`}
              >
                {d.toLocaleDateString(undefined, { weekday: "short", month: "short", day: "numeric" })}
              </button>
            ))}
          </div>

          <div className="text-xs uppercase tracking-widest text-mist mb-3 mt-6">Select a time</div>
          <div className="grid grid-cols-3 gap-2">
            {TIMES.map((t) => (
              <button
                key={t}
                onClick={() => setSelectedTime(t)}
                className={`focus-ring rounded-lg py-2.5 text-xs border ${
                  selectedTime === t
                    ? "bg-volt border-volt text-white"
                    : "bg-graphite border-chrome/10 text-mist hover:text-white"
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          <Button
            onClick={handleBook}
            disabled={!selectedDay || !selectedTime || submitting}
            className="w-full mt-8"
          >
            {submitting ? "Booking…" : "Book Appointment"}
          </Button>
        </GlassCard>
      </div>
    </StepShell>
  );
}
