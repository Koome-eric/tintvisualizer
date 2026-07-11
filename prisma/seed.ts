import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

// Full license audit performed against each file's embedded Sketchfab
// metadata / license.txt. commercialUse=false entries are CC-BY-NC or
// CC-BY-NC-SA — they stay in the catalog (so nothing is silently lost)
// but are filtered out of the public funnel by /api/car-models unless
// you flip the flag after securing a commercial license.
const CAR_ASSETS = [
  { slug: "vw-beetle-1963", make: "volkswagen", makeLabel: "Volkswagen", label: "Beetle", year: "1963", format: "gltf", filePath: "/models/vw-beetle-1963/scene.gltf", author: "DisneyCars", sourceUrl: "https://sketchfab.com/supercarmodels", licenseType: "CC-BY-4.0", commercialUse: true },
  { slug: "chevrolet-camaro-1970", make: "chevrolet", makeLabel: "Chevrolet", label: "Camaro", year: "1970", format: "gltf", filePath: "/models/chevrolet-camaro-1970/scene.gltf", author: "DisneyCars", sourceUrl: "https://sketchfab.com/supercarmodels", licenseType: "CC-BY-4.0", commercialUse: true },
  { slug: "vw-golf-gti-mk1-1976", make: "volkswagen", makeLabel: "Volkswagen", label: "Golf GTI Mk1", year: "1976", format: "glb", filePath: "/models/vw-golf-gti-mk1-1976.glb", author: "Ddiaz Design", sourceUrl: "https://sketchfab.com/ddiaz-design", licenseType: "CC-BY-NC-SA-4.0", commercialUse: false },
  { slug: "ford-gt-lm-spec-ii-2006", make: "ford", makeLabel: "Ford", label: "GT LM Spec II Test Car", year: "2006", format: "gltf", filePath: "/models/ford-gt-lm-spec-ii-2006/scene.gltf", author: "kevin (ケビン)", sourceUrl: "https://sketchfab.com/sohyalebret", licenseType: "CC-BY-4.0", commercialUse: true },
  { slug: "mini-jcw-r56-2011", make: "mini", makeLabel: "Mini", label: "John Cooper Works (R56)", year: "2011", format: "gltf", filePath: "/models/mini-jcw-r56-2011/scene.gltf", author: "DisneyCars", sourceUrl: "https://sketchfab.com/supercarmodels", licenseType: "CC-BY-4.0", commercialUse: true },
  { slug: "vw-golf-gti-clubsport-mk7-2016", make: "volkswagen", makeLabel: "Volkswagen", label: "Golf GTI Clubsport Mk7", year: "2016", format: "glb", filePath: "/models/vw-golf-gti-clubsport-mk7-2016.glb", author: "Ddiaz Design", sourceUrl: "https://sketchfab.com/ddiaz-design", licenseType: "CC-BY-NC-SA-4.0", commercialUse: false },
  { slug: "dodge-challenger-hellcat-2018", make: "dodge", makeLabel: "Dodge", label: "Challenger SRT Hellcat", year: "2018", format: "gltf", filePath: "/models/dodge-challenger-hellcat-2018/scene.gltf", author: "Emmanual Robinson, Jr.", sourceUrl: "https://sketchfab.com/3001105", licenseType: "CC-BY-4.0", commercialUse: true },
  { slug: "audi-etron-vision-gt-2018", make: "audi", makeLabel: "Audi", label: "e-tron Vision Gran Turismo", year: "2018", format: "gltf", filePath: "/models/audi-etron-vision-gt-2018/scene.gltf", author: "kevin (ケビン)", sourceUrl: "https://sketchfab.com/sohyalebret", licenseType: "CC-BY-4.0", commercialUse: true },
  { slug: "ford-gt-heritage-2019", make: "ford", makeLabel: "Ford", label: "GT Heritage Edition", year: "2019", format: "gltf", filePath: "/models/ford-gt-heritage-2019/scene.gltf", author: "Ddiaz Design", sourceUrl: "https://sketchfab.com/ddiaz-design", licenseType: "CC-BY-NC-SA-4.0", commercialUse: false },
  { slug: "honda-nsx-2019", make: "honda", makeLabel: "Honda", label: "NSX", year: "2019", format: "gltf", filePath: "/models/honda-nsx-2019/scene.gltf", author: "Ddiaz Design", sourceUrl: "https://sketchfab.com/ddiaz-design", licenseType: "CC-BY-NC-SA-4.0", commercialUse: false },
  { slug: "chevrolet-corvette-c8-2020", make: "chevrolet", makeLabel: "Chevrolet", label: "Corvette C8 Stingray Convertible", year: "2020", format: "gltf", filePath: "/models/chevrolet-corvette-c8-2020/scene.gltf", author: "Ddiaz Design", sourceUrl: "https://sketchfab.com/ddiaz-design", licenseType: "CC-BY-4.0", commercialUse: true },
  // Community model titled "Cavallo Daytona SP3" (author avoided naming Ferrari directly) — visually a Ferrari Daytona SP3.
  { slug: "ferrari-daytona-sp3-2022", make: "ferrari", makeLabel: "Ferrari", label: "Daytona SP3", year: "2022", format: "gltf", filePath: "/models/ferrari-daytona-sp3-2022/scene.gltf", author: "DisneyCars", sourceUrl: "https://sketchfab.com/supercarmodels", licenseType: "CC-BY-4.0", commercialUse: true },
  { slug: "toyota-hilux-2022", make: "toyota", makeLabel: "Toyota", label: "Hilux", year: "2022", format: "gltf", filePath: "/models/toyota-hilux-2022/scene.gltf", author: "BHP3D", sourceUrl: "https://sketchfab.com/BHP3D", licenseType: "CC-BY-4.0", commercialUse: true },
  { slug: "chevrolet-malibu-1965", make: "chevrolet", makeLabel: "Chevrolet", label: "Malibu", year: "1965", format: "gltf", filePath: "/models/chevrolet-malibu-1965/scene.gltf", author: "Joko_P", sourceUrl: "https://sketchfab.com/joko_p", licenseType: "CC-BY-4.0", commercialUse: true },
  { slug: "mclaren-p1", make: "mclaren", makeLabel: "McLaren", label: "P1", year: null, format: "gltf", filePath: "/models/mclaren-p1/scene.gltf", author: "David Gvakharia", sourceUrl: "https://sketchfab.com/DavidAnd3D", licenseType: "Sketchfab Standard", commercialUse: true },
  { slug: "bmw-e36-m3", make: "bmw", makeLabel: "BMW", label: "E36 M3", year: null, format: "glb", filePath: "/models/bmw-e36-m3.glb", author: "Martin Trafas", sourceUrl: "https://sketchfab.com/Bexxie", licenseType: "CC-BY-4.0", commercialUse: true },
  { slug: "chrysler-new-yorker-1971", make: "chrysler", makeLabel: "Chrysler", label: "New Yorker", year: "1971", format: "glb", filePath: "/models/chrysler-new-yorker-1971.glb", author: "lokeig", sourceUrl: "https://sketchfab.com/lokeig", licenseType: "CC-BY-NC-4.0", commercialUse: false },
  { slug: "fiat-abarth-500", make: "fiat", makeLabel: "Fiat", label: "Abarth 500", year: null, format: "gltf", filePath: "/models/fiat-abarth-500/scene.gltf", author: "Luquita", sourceUrl: "https://sketchfab.com/speedmodel", licenseType: "CC-BY-4.0", commercialUse: true },
  { slug: "ford-mustang-1965", make: "ford", makeLabel: "Ford", label: "Mustang", year: "1965", format: "gltf", filePath: "/models/ford-mustang-1965/scene.gltf", author: "Pooya_dh", sourceUrl: "https://sketchfab.com/Pooya_dh", licenseType: "CC-BY-NC-4.0", commercialUse: false },
  { slug: "hummer-ev", make: "hummer", makeLabel: "Hummer", label: "EV", year: null, format: "glb", filePath: "/models/hummer-ev.glb", author: "Ajay Gawde", sourceUrl: "https://sketchfab.com/aagawde", licenseType: "CC-BY-4.0", commercialUse: true },
  { slug: "hyundai-kona", make: "hyundai", makeLabel: "Hyundai", label: "Kona", year: null, format: "gltf", filePath: "/models/hyundai-kona/scene.gltf", author: "GT Cars", sourceUrl: "https://sketchfab.com/Car2022", licenseType: "CC-BY-4.0", commercialUse: true },
  { slug: "lamborghini-aventador", make: "lamborghini", makeLabel: "Lamborghini", label: "Aventador", year: null, format: "gltf", filePath: "/models/lamborghini-aventador/scene.gltf", author: "Outlaw Games™", sourceUrl: "https://sketchfab.com/Outlaw_Games", licenseType: "CC-BY-NC-4.0", commercialUse: false },
  { slug: "mercedes-sl65-amg", make: "mercedes", makeLabel: "Mercedes-Benz", label: "SL65 AMG", year: null, format: "gltf", filePath: "/models/mercedes-sl65-amg/scene.gltf", author: "All-Wide", sourceUrl: "https://sketchfab.com/dsm350", licenseType: "CC-BY-4.0", commercialUse: true },
  { slug: "mercedes-sl63-amg", make: "mercedes", makeLabel: "Mercedes-Benz", label: "SL63 AMG", year: null, format: "gltf", filePath: "/models/mercedes-sl63-amg/scene.gltf", author: "Black Snow", sourceUrl: "https://sketchfab.com/BlackSnow02", licenseType: "CC-BY-4.0", commercialUse: true },
  { slug: "pagani-huayra-r", make: "pagani", makeLabel: "Pagani", label: "Huayra R", year: null, format: "gltf", filePath: "/models/pagani-huayra-r/scene.gltf", author: "kevin (ケビン)", sourceUrl: "https://sketchfab.com/sohyalebret", licenseType: "CC-BY-4.0", commercialUse: true },
  { slug: "porsche-911", make: "porsche", makeLabel: "Porsche", label: "911", year: null, format: "gltf", filePath: "/models/porsche-911/scene.gltf", author: "Arslon.Aminboyv™", sourceUrl: "https://sketchfab.com/RxARSLON", licenseType: "CC-BY-4.0", commercialUse: true },
  { slug: "porsche-gt3-rs", make: "porsche", makeLabel: "Porsche", label: "GT3 RS", year: null, format: "gltf", filePath: "/models/porsche-gt3-rs/scene.gltf", author: "Black Snow", sourceUrl: "https://sketchfab.com/BlackSnow02", licenseType: "CC-BY-4.0", commercialUse: true },
  { slug: "renault-5", make: "renault", makeLabel: "Renault", label: "5", year: null, format: "gltf", filePath: "/models/renault-5/scene.gltf", author: "boitaloran", sourceUrl: "https://sketchfab.com/boitaloran", licenseType: "CC-BY-4.0", commercialUse: true },
  { slug: "datsun-100a", make: "datsun", makeLabel: "Datsun", label: "100A (Satsuma Stok)", year: null, format: "glb", filePath: "/models/datsun-100a.glb", author: "Viewman", sourceUrl: "https://sketchfab.com/Viewman", licenseType: "CC-BY-4.0", commercialUse: true },
  { slug: "ford-f100-1967", make: "ford", makeLabel: "Ford", label: "F-100", year: "1967", format: "glb", filePath: "/models/ford-f100-1967.glb", author: "Lokeig", sourceUrl: "https://sketchfab.com/lokeig", licenseType: "CC-BY-NC-4.0", commercialUse: false },
  { slug: "toyota-gt86", make: "toyota", makeLabel: "Toyota", label: "GT-86", year: null, format: "gltf", filePath: "/models/toyota-gt86/scene.gltf", author: "Car2022", sourceUrl: "https://sketchfab.com/Car2022", licenseType: "CC-BY-4.0", commercialUse: true },
  { slug: "toyota-supra-mk4-1997", make: "toyota", makeLabel: "Toyota", label: "Supra Mk4", year: "1997", format: "gltf", filePath: "/models/toyota-supra-mk4-1997/scene.gltf", author: "Pooya_dh", sourceUrl: "https://sketchfab.com/Pooya_dh", licenseType: "CC-BY-NC-4.0", commercialUse: false },
  { slug: "other-muscle-car-generic", make: "other", makeLabel: "Other", label: "Muscle Car (Generic)", year: null, format: "glb", filePath: "/models/other-muscle-car-generic.glb", author: "the_86_guy", sourceUrl: "https://sketchfab.com/the_86_guy", licenseType: "CC-BY-4.0", commercialUse: true },
  { slug: "other-cyberpunk-concept", make: "other", makeLabel: "Other", label: "Cyberpunk Concept", year: null, format: "glb", filePath: "/models/other-cyberpunk-concept.glb", author: "4d_Bob", sourceUrl: "https://sketchfab.com/3d_Bob", licenseType: "CC-BY-4.0", commercialUse: true },
];

async function main() {
  for (const asset of CAR_ASSETS) {
    await prisma.carAsset.upsert({
      where: { slug: asset.slug },
      update: asset,
      create: asset,
    });
  }
  console.log(`Seeded ${CAR_ASSETS.length} car assets (${CAR_ASSETS.filter((a) => a.commercialUse).length} commercial-use, ${CAR_ASSETS.filter((a) => !a.commercialUse).length} preview-only).`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
