// Vehicle make/model selection is now driven entirely by the CarAsset
// catalog in Postgres (see /api/car-makes, /api/car-models, prisma/seed.ts)
// so the funnel only ever offers vehicles we actually have a 3D model for.
// This file now only holds survey data that isn't tied to the 3D catalog.

export const VEHICLE_COLORS = [
  { id: "pearl-white", label: "Pearl White", hex: "#f2f1ec" },
  { id: "midnight-black", label: "Midnight Black", hex: "#0c0d10" },
  { id: "metallic-silver", label: "Metallic Silver", hex: "#b7bcc4" },
  { id: "gunmetal-gray", label: "Gunmetal Gray", hex: "#4b4e57" },
  { id: "deep-blue-metallic", label: "Deep Blue Metallic", hex: "#1c3a63" },
  { id: "red-multi-coat", label: "Red Multi-Coat", hex: "#7a0d16" },
];

export const GOALS = [
  { id: "privacy", label: "Privacy" },
  { id: "heat", label: "Heat Rejection" },
  { id: "uv", label: "UV Protection" },
  { id: "appearance", label: "Appearance" },
  { id: "security", label: "Security" },
  { id: "glare", label: "Glare Reduction" },
];

export const TIMELINES = [
  { id: "asap", label: "ASAP" },
  { id: "week", label: "This Week" },
  { id: "two_weeks", label: "Within 2 Weeks" },
  { id: "month", label: "This Month" },
  { id: "researching", label: "Just Researching" },
];
