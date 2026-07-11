"use client";

import type { ComponentType } from "react";
import { AnimatePresence } from "framer-motion";
import { STEP_ORDER, useFunnelStore } from "@/lib/funnelStore";
import { ProgressBar } from "./ProgressBar";
import { StepVehicleMake } from "./StepVehicleMake";
import { StepVehiclePicker } from "./StepVehiclePicker";
import { StepVehicleColor } from "./StepVehicleColor";
import { StepConfigurator } from "./StepConfigurator";
import { StepGoals } from "./StepGoals";
import { StepTimeline } from "./StepTimeline";
import { StepRecommendation } from "./StepRecommendation";
import { StepLeadCapture } from "./StepLeadCapture";
import { StepBooking } from "./StepBooking";
import { StepThankYou } from "./StepThankYou";

const STEP_COMPONENTS: Record<(typeof STEP_ORDER)[number], React.ComponentType> = {
  make: StepVehicleMake,
  vehicle: StepVehiclePicker,
  color: StepVehicleColor,
  configurator: StepConfigurator,
  goals: StepGoals,
  timeline: StepTimeline,
  recommendation: StepRecommendation,
  lead: StepLeadCapture,
  booking: StepBooking,
  thanks: StepThankYou,
};

export function Funnel() {
  const stepIndex = useFunnelStore((s) => s.stepIndex);
  const stepId = STEP_ORDER[stepIndex];
  const StepComponent = STEP_COMPONENTS[stepId];

  return (
    <div className="relative min-h-screen bg-radial-fade">
      <ProgressBar />
      <AnimatePresence mode="wait">
        <div key={stepId}>
          <StepComponent />
        </div>
      </AnimatePresence>
    </div>
  );
}
