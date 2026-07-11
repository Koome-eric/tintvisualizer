import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const assets = await prisma.carAsset.findMany({
    where: { commercialUse: true },
    select: { make: true, makeLabel: true },
    distinct: ["make"],
    orderBy: { makeLabel: "asc" },
  });

  return NextResponse.json(
    assets.map((a) => ({ id: a.make, label: a.makeLabel }))
  );
}
