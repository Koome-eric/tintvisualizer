import { TintState } from "./tintPresets";

export type Recommendation = {
  recommendedTint: number;
  recommendedFilm: "Standard" | "Ceramic" | "Premium Ceramic";
  privacyScore: number;
  heatRejectionScore: number;
  uvProtectionScore: number;
};

// Simple, transparent scoring model (stands in for a live AI call):
// goals shift a baseline VLT recommendation, and film tier is chosen from
// how many "performance" goals (heat/uv/security) were selected.
export function buildRecommendation(goals: string[], timeline: string, currentTint: TintState): Recommendation {
  let baseline = 35;

  if (goals.includes("privacy")) baseline -= 12;
  if (goals.includes("security")) baseline -= 8;
  if (goals.includes("appearance")) baseline -= 5;
  if (goals.includes("glare")) baseline -= 5;
  if (goals.includes("heat")) baseline -= 3;
  if (goals.includes("uv")) baseline += 2; // UV protection doesn't require darkness

  const recommendedTint = Math.max(5, Math.min(50, Math.round(baseline)));

  const performanceGoals = ["heat", "uv", "security"].filter((g) => goals.includes(g)).length;
  const recommendedFilm: Recommendation["recommendedFilm"] =
    performanceGoals >= 2 ? "Premium Ceramic" : performanceGoals === 1 ? "Ceramic" : "Standard";

  const privacyScore = goals.includes("privacy") || goals.includes("security") ? 92 : 68;
  const heatRejectionScore = recommendedFilm === "Premium Ceramic" ? 96 : recommendedFilm === "Ceramic" ? 85 : 65;
  const uvProtectionScore = recommendedFilm === "Standard" ? 90 : 99; // nearly all films block ~99% UV

  return {
    recommendedTint,
    recommendedFilm,
    privacyScore,
    heatRejectionScore,
    uvProtectionScore,
  };
}
