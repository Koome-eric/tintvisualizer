import { create } from "zustand";
import { DEFAULT_TINT_STATE, TintState, TintZoneKey } from "./tintPresets";
import { buildRecommendation, Recommendation } from "./recommendation";
import { CarAssetDTO } from "./carCatalog";

export const STEP_ORDER = [
  "make",
  "vehicle",
  "color",
  "configurator",
  "goals",
  "timeline",
  "recommendation",
  "lead",
  "booking",
  "thanks",
] as const;

export type StepId = (typeof STEP_ORDER)[number];

export type CameraPreset =
  | "front"
  | "rear"
  | "side"
  | "front3q"
  | "rear3q"
  | "top"
  | "driver"
  | "passenger"
  | "dashboard";

export type Environment = "studio" | "showroom" | "daylight" | "sunset" | "night";

type FunnelState = {
  stepIndex: number;
  make: string | null;
  vehicle: CarAssetDTO | null;
  color: string | null;
  tint: TintState;
  cameraPreset: CameraPreset;
  environment: Environment;
  goals: string[];
  timeline: string | null;
  recommendation: Recommendation | null;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  appointmentAt: string | null;
  leadId: string | null;

  goToStep: (step: StepId) => void;
  next: () => void;
  back: () => void;
  setMake: (v: string) => void;
  setVehicle: (v: CarAssetDTO) => void;
  setColor: (v: string) => void;
  setTintZone: (zone: TintZoneKey, value: number) => void;
  applyTintPreset: (vlt: number) => void;
  setCameraPreset: (p: CameraPreset) => void;
  setEnvironment: (e: Environment) => void;
  toggleGoal: (id: string) => void;
  setTimeline: (id: string) => void;
  computeRecommendation: () => void;
  setContact: (f: Partial<Pick<FunnelState, "firstName" | "lastName" | "email" | "phone">>) => void;
  setAppointmentAt: (iso: string) => void;
  setLeadId: (id: string) => void;
};

export const useFunnelStore = create<FunnelState>((set, get) => ({
  stepIndex: 0,
  make: null,
  vehicle: null,
  color: null,
  tint: DEFAULT_TINT_STATE,
  cameraPreset: "front3q",
  environment: "showroom",
  goals: [],
  timeline: null,
  recommendation: null,
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  appointmentAt: null,
  leadId: null,

  goToStep: (step) => set({ stepIndex: STEP_ORDER.indexOf(step) }),
  next: () => set((s) => ({ stepIndex: Math.min(s.stepIndex + 1, STEP_ORDER.length - 1) })),
  back: () => set((s) => ({ stepIndex: Math.max(s.stepIndex - 1, 0) })),

  setMake: (v) => set({ make: v }),
  setVehicle: (v) => set({ vehicle: v }),
  setColor: (v) => set({ color: v }),

  setTintZone: (zone, value) => set((s) => ({ tint: { ...s.tint, [zone]: value } })),
  applyTintPreset: (vlt) =>
    set((s) => ({
      tint: {
        windshield: Math.max(vlt, 70), // windshields are rarely legal below ~70
        frontWindow: vlt,
        rearWindow: vlt,
        rearWindshield: vlt,
        sunroof: vlt,
      },
    })),

  setCameraPreset: (p) => set({ cameraPreset: p }),
  setEnvironment: (e) => set({ environment: e }),

  toggleGoal: (id) =>
    set((s) => ({
      goals: s.goals.includes(id) ? s.goals.filter((g) => g !== id) : [...s.goals, id],
    })),
  setTimeline: (id) => set({ timeline: id }),

  computeRecommendation: () => {
    const { goals, timeline, tint } = get();
    set({ recommendation: buildRecommendation(goals, timeline ?? "researching", tint) });
  },

  setContact: (f) => set(f),
  setAppointmentAt: (iso) => set({ appointmentAt: iso }),
  setLeadId: (id) => set({ leadId: id }),
}));
