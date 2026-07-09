import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const defaultYears = [2026, 2025, 2024];

const getTrimsForType = (type: string) => {
  switch (type) {
    case 'ev':
      return [
        { name: 'Standard Range', priceDelta: 0 },
        { name: 'Long Range Dual Motor', priceDelta: 12000 },
        { name: 'Performance Plaid', priceDelta: 28000 }
      ];
    case 'truck':
      return [
        { name: 'XL Utility', priceDelta: 0 },
        { name: 'Lariat Edition', priceDelta: 15000 },
        { name: 'Raptor Off-Road', priceDelta: 32000 }
      ];
    default:
      return [
        { name: 'Premium Base', priceDelta: 0 },
        { name: 'Dynamic Sport', priceDelta: 6500 },
        { name: 'Executive Platinum', priceDelta: 18000 }
      ];
  }
};

const getColorsForBrand = (brandName: string) => {
  const colors: Record<string, { name: string; hex: string; isDark: boolean }[]> = {
    'Toyota': [
      { name: 'Midnight Black Metallic', hex: '#111318', isDark: true },
      { name: 'Wind Chill Pearl White', hex: '#fbfcfd', isDark: false },
      { name: 'Supersonic Red Accent', hex: '#be123c', isDark: true },
      { name: 'Army Olive Green', hex: '#3f4e3c', isDark: true },
      { name: 'Heavy Metal Silver', hex: '#6b7280', isDark: true }
    ],
    'Tesla': [
      { name: 'Solid Stealth Black', hex: '#0a0a0a', isDark: true },
      { name: 'Ultra Multi-Coat White', hex: '#f4f4f5', isDark: false },
      { name: 'Midnight Silver Metallic', hex: '#3f3f46', isDark: true },
      { name: 'Ultra Deep Crimson Red', hex: '#881337', isDark: true },
      { name: 'Deep Sea Metallic Blue', hex: '#1e3a8a', isDark: true }
    ],
    'BMW': [
      { name: 'Black Sapphire Metallic', hex: '#18181b', isDark: true },
      { name: 'Alpine Frozen Matte White', hex: '#f3f4f6', isDark: false },
      { name: 'Portimao Deep Racing Blue', hex: '#1d4ed8', isDark: true },
      { name: 'Brooklyn Oxide Grey Accent', hex: '#cbd5e1', isDark: false },
      { name: 'Isle of Man Green Pearl', hex: '#064e3b', isDark: true }
    ]
  };

  return colors[brandName] || [
    { name: 'Piano Black', hex: '#1c1917', isDark: true },
    { name: 'Chalk White', hex: '#fafaf9', isDark: false },
    { name: 'Silver Slate', hex: '#78716c', isDark: true },
    { name: 'Oceanic Blue', hex: '#0369a1', isDark: true },
    { name: 'Guards Red', hex: '#b91c1c', isDark: true }
  ];
};

async function main() {
  console.log('Seeding TintVision database...');

  // Clean existing tables
  await prisma.savedConfiguration.deleteMany();
  await prisma.carColor.deleteMany();
  await prisma.carTrim.deleteMany();
  await prisma.carYear.deleteMany();
  await prisma.carModel.deleteMany();
  await prisma.brand.deleteMany();

  const brandData = [
    {
      name: 'Toyota',
      models: [
        { name: 'Camry Hybrid', type: 'sedan' },
        { name: 'RAV4 Crossover', type: 'suv' },
        { name: 'Prius Prime EV', type: 'ev' },
        { name: 'Tacoma DualCab', type: 'truck' },
        { name: 'GR Supra Coupe', type: 'coupe' }
      ]
    },
    {
      name: 'Tesla',
      models: [
        { name: 'Model S Plaid', type: 'ev' },
        { name: 'Model 3 Highland', type: 'ev' },
        { name: 'Model X Falcon', type: 'ev' },
        { name: 'Model Y Juniper', type: 'ev' },
        { name: 'Cybertruck Tri-Motor', type: 'truck' }
      ]
    },
    {
      name: 'BMW',
      models: [
        { name: '3 Series Sedan', type: 'sedan' },
        { name: 'i5 All-Electric', type: 'ev' },
        { name: 'M4 Competition Coupe', type: 'coupe' },
        { name: 'X5 SAV Sports SUV', type: 'suv' },
        { name: 'i8 Hybrid Supercar', type: 'coupe' }
      ]
    }
  ];

  for (const b of brandData) {
    const brand = await prisma.brand.create({
      data: { name: b.name }
    });

    for (const m of b.models) {
      const model = await prisma.carModel.create({
        data: {
          name: m.name,
          type: m.type,
          brandId: brand.id
        }
      });

      // Seed Colors for Model
      const brandColors = getColorsForBrand(b.name);
      for (const col of brandColors) {
        await prisma.carColor.create({
          data: {
            name: col.name,
            hex: col.hex,
            isDark: col.isDark,
            modelId: model.id
          }
        });
      }

      // Seed Years, Trims for Model
      for (const yearVal of defaultYears) {
        const carYear = await prisma.carYear.create({
          data: {
            year: yearVal,
            modelId: model.id
          }
        });

        const trims = getTrimsForType(m.type);
        for (const trim of trims) {
          await prisma.carTrim.create({
            data: {
              name: trim.name,
              priceDelta: trim.priceDelta,
              yearId: carYear.id
            }
          });
        }
      }
    }
  }

  // Seed sample configurations
  await prisma.savedConfiguration.createMany({
    data: [
      {
        name: 'My Stealth Model S',
        brandName: 'Tesla',
        modelName: 'Model S Plaid',
        year: 2026,
        trimName: 'Performance Plaid',
        colorName: 'Solid Stealth Black',
        colorHex: '#0a0a0a',
        windshield: 70,
        frontDriver: 20,
        frontPassenger: 20,
        rearDriver: 5,
        rearPassenger: 5,
        rearWindshield: 5,
        sunroof: 15
      },
      {
        name: 'Sleek M4 Coupe',
        brandName: 'BMW',
        modelName: 'M4 Competition Coupe',
        year: 2025,
        trimName: 'Dynamic Sport',
        colorName: 'Alpine Frozen Matte White',
        colorHex: '#f3f4f6',
        windshield: 100,
        frontDriver: 35,
        frontPassenger: 35,
        rearDriver: 15,
        rearPassenger: 15,
        rearWindshield: 15,
        sunroof: 5
      }
    ]
  });

  console.log('TintVision database seeded successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
