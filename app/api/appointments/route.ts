import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: NextRequest) {
  try {
    const { leadId, scheduledAt } = await req.json();
    if (!leadId || !scheduledAt) {
      return NextResponse.json({ error: "leadId and scheduledAt are required" }, { status: 400 });
    }

    const appointment = await prisma.appointment.upsert({
      where: { leadId },
      update: { scheduledAt: new Date(scheduledAt) },
      create: { leadId, scheduledAt: new Date(scheduledAt) },
    });

    return NextResponse.json({ id: appointment.id }, { status: 201 });
  } catch (err) {
    console.error("Failed to create appointment:", err);
    return NextResponse.json({ error: "Failed to save appointment" }, { status: 500 });
  }
}
