import { TintZoneKey } from "./tintPresets";

export type MaterialClass = "paint" | "glass";

// Broadened from the first pass after auditing every material name across
// all 34 seeded models (see prisma/seed.ts). Many real Sketchfab exports
// don't use "paint"/"body" at all — Renault uses French ("Caros" short for
// "Carrosserie"), Fiat uses Italian ("Livrea" = livery), several use plain
// color words or a generic "primary"/"main" slot instead.
const PAINT_KEYWORDS = /paint|livery|livrea|carross|carpaint|car_paint|bodywork|coachwork|\bbody\b|\bcaros\b|\bprimary\b|maincolor/i;
const GLASS_KEYWORDS = /glass|glazing|window|windshield|windscreen|vitre|glace|screen(?!.*(gauge|gps|dash|display))/i;

// Materials that should never be treated as "the body paint" even when they
// end up as the largest surface area in a model with no keyword match
// (chrome trim, tires, interior trim etc. can dominate area in some rigs).
const PAINT_FALLBACK_EXCLUDE =
  /glass|glazing|window|tire|tyre|rubber|chrome|interior|leather|seat|carbon|brake|disc|caliper|light|lamp|badge|mirror|plastic|engine|exhaust|wheel|rim|undercarriage|chassis|grille|emissive|emission|reflect|fabric|carpet|dash|gauge|speaker|belt|stitch|logo|plate|scene|root/i;

export function classifyMaterial(name: string): MaterialClass | null {
  if (GLASS_KEYWORDS.test(name)) return "glass";
  if (PAINT_KEYWORDS.test(name)) return "paint";
  return null;
}

export function isGlass(name: string) {
  return GLASS_KEYWORDS.test(name);
}

export function isPaintCandidateForFallback(name: string) {
  return !PAINT_FALLBACK_EXCLUDE.test(name) && !GLASS_KEYWORDS.test(name);
}

export function glassZoneFor(name: string): TintZoneKey {
  const n = name.toLowerCase();
  if (/windshield|windscreen|windshld|vitre|glace/.test(n) && /rear|back|arri/.test(n)) return "rearWindshield";
  if (/windshield|windscreen|windshld/.test(n)) return "windshield";
  if (/sunroof|moonroof|roof.?glass/.test(n)) return "sunroof";
  if (/rear|back|arri/.test(n)) return "rearWindow";
  return "frontWindow";
}
