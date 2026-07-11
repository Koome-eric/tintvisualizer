import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const {
      firstName,
      lastName,
      email,
      phone,
      vehicleMake,
      vehicle,
      vehicleColor,
      tint,
      goals,
      timeline,
      recommendation,
    } = body;

    if (!firstName || !lastName || !email || !phone) {
      return NextResponse.json({ error: "Missing required contact fields" }, { status: 400 });
    }

    const lead = await prisma.lead.create({
      data: {
        firstName,
        lastName,
        email,
        phone,
        vehicleMake: vehicleMake ?? "unknown",
        vehicleAssetId: vehicle?.id ?? "unknown",
        vehicleLabel: vehicle?.label ?? "unknown",
        vehicleYear: vehicle?.year ?? null,
        vehicleColor: vehicleColor ?? "unknown",
        windshieldTint: tint?.windshield ?? 70,
        frontWindowTint: tint?.frontWindow ?? 35,
        rearWindowTint: tint?.rearWindow ?? 20,
        rearWindshieldTint: tint?.rearWindshield ?? 20,
        sunroofTint: tint?.sunroof ?? 20,
        goals: Array.isArray(goals) ? goals.join(",") : "",
        timeline: timeline ?? "researching",
        recommendedTint: recommendation?.recommendedTint ?? null,
        recommendedFilm: recommendation?.recommendedFilm ?? null,
        privacyScore: recommendation?.privacyScore ?? null,
        heatRejectionScore: recommendation?.heatRejectionScore ?? null,
        uvProtectionScore: recommendation?.uvProtectionScore ?? null,
      },
    });

    return NextResponse.json({ id: lead.id }, { status: 201 });
  } catch (err) {
    console.error("Failed to create lead:", err);
    return NextResponse.json({ error: "Failed to save lead" }, { status: 500 });
  }
}
