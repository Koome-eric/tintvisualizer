// Tint "VLT" (visible light transmission) presets.
// Value = percent of light that passes through the glass (100 = clear, 5 = near opaque).
export const TINT_PRESETS = [
  { id: "70", label: "70%", vlt: 70 },
  { id: "50", label: "50%", vlt: 50 },
  { id: "35", label: "35%", vlt: 35 },
  { id: "20", label: "20%", vlt: 20 },
  { id: "15", label: "15%", vlt: 15 },
  { id: "5", label: "5%", vlt: 5 },
  { id: "limo", label: "Limo", vlt: 2 },
];

export type TintZoneKey =
  | "windshield"
  | "frontWindow"
  | "rearWindow"
  | "rearWindshield"
  | "sunroof";

export const TINT_ZONES: { key: TintZoneKey; label: string; defaultVlt: number }[] = [
  { key: "windshield", label: "Windshield", defaultVlt: 70 },
  { key: "frontWindow", label: "Front Windows", defaultVlt: 35 },
  { key: "rearWindow", label: "Rear Windows", defaultVlt: 20 },
  { key: "rearWindshield", label: "Rear Windshield", defaultVlt: 20 },
  { key: "sunroof", label: "Sunroof", defaultVlt: 20 },
];

export type TintState = Record<TintZoneKey, number>;

export const DEFAULT_TINT_STATE: TintState = {
  windshield: 70,
  frontWindow: 35,
  rearWindow: 20,
  rearWindshield: 20,
  sunroof: 20,
};

// Converts a VLT percentage into a visual opacity/darkness value used by the
// glass material in the 3D scene. Lower VLT -> darker & less transmissive.
export function vltToGlassParams(vlt: number) {
  const clamped = Math.min(100, Math.max(2, vlt));
  const opacity = 1 - clamped / 100; // how much the glass darkens visually
  return {
    opacity: 0.12 + opacity * 0.8, // base glass always has a little tint
    transmission: clamped / 100, // three.js MeshPhysicalMaterial transmission
    color: clamped < 25 ? "#05060a" : clamped < 50 ? "#0d1420" : "#16243a",
  };
}
