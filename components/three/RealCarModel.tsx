"use client";

import { useTintedVehicle } from "./useTintedVehicle";
import { TintState } from "@/lib/tintPresets";

export function RealCarModel({
  filePath,
  paintColor,
  tint,
}: {
  filePath: string;
  paintColor: string;
  tint: TintState;
}) {
  const model = useTintedVehicle(filePath, paintColor, tint);
  return <primitive object={model} />;
}
