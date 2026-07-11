import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { CarAssetDTO } from "@/lib/carCatalog";

export async function GET(req: NextRequest) {
  const make = req.nextUrl.searchParams.get("make");
  if (!make) {
    return NextResponse.json({ error: "make query param is required" }, { status: 400 });
  }

  const assets = await prisma.carAsset.findMany({
    where: { make, commercialUse: true },
    orderBy: [{ label: "asc" }],
  });

  const dto: CarAssetDTO[] = assets.map((a) => ({
    id: a.id,
    slug: a.slug,
    make: a.make,
    makeLabel: a.makeLabel,
    label: a.label,
    year: a.year,
    format: a.format as "glb" | "gltf",
    filePath: a.filePath,
    author: a.author,
    sourceUrl: a.sourceUrl,
    licenseType: a.licenseType,
  }));

  return NextResponse.json(dto);
}
