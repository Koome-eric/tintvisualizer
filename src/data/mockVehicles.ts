import { Brand, CarColor, CarModel, CarTrim, CarYear, SavedConfiguration } from '../types';

// Standard years to reuse
const defaultYears = [2026, 2025, 2024];

// Standard trims based on vehicle class
const getTrimsForType = (type: string): CarTrim[] => {
  switch (type) {
    case 'ev':
      return [
        { id: 'trim-std', name: 'Standard Range', priceDelta: 0 },
        { id: 'trim-lr', name: 'Long Range Dual Motor', priceDelta: 12000 },
        { id: 'trim-perf', name: 'Performance Plaid', priceDelta: 28000 }
      ];
    case 'truck':
      return [
        { id: 'trim-work', name: 'XL Utility', priceDelta: 0 },
        { id: 'trim-mid', name: 'Lariat Edition', priceDelta: 15000 },
        { id: 'trim-high', name: 'Raptor Off-Road', priceDelta: 32000 }
      ];
    default:
      return [
        { id: 'trim-base', name: 'Premium Base', priceDelta: 0 },
        { id: 'trim-sport', name: 'Dynamic Sport', priceDelta: 6500 },
        { id: 'trim-ultra', name: 'Executive Platinum', priceDelta: 18000 }
      ];
  }
};

// Generates 3 years with 3 trims each
const generateYears = (type: string): CarYear[] => {
  return defaultYears.map((year, yIdx) => ({
    id: `year-${year}`,
    year,
    trims: getTrimsForType(type).map(trim => ({
      ...trim,
      id: `${trim.id}-${year}`
    }))
  }));
};

// Custom premium colors for each brand to feel authentic
const getColorsForBrand = (brandName: string): CarColor[] => {
  const brandColors: Record<string, CarColor[]> = {
    'Toyota': [
      { id: 'toy-blk', name: 'Midnight Black Metallic', hex: '#111318', isDark: true },
      { id: 'toy-wht', name: 'Wind Chill Pearl White', hex: '#fbfcfd', isDark: false },
      { id: 'toy-red', name: 'Supersonic Red Accent', hex: '#be123c', isDark: true },
      { id: 'toy-grn', name: 'Army Olive Green', hex: '#3f4e3c', isDark: true },
      { id: 'toy-gry', name: 'Heavy Metal Silver', hex: '#6b7280', isDark: true }
    ],
    'Honda': [
      { id: 'hon-blk', name: 'Crystal Black Pearl', hex: '#0f172a', isDark: true },
      { id: 'hon-wht', name: 'Platinum White Pearl', hex: '#fafaf9', isDark: false },
      { id: 'hon-blu', name: 'Still Night Blue', hex: '#1d4ed8', isDark: true },
      { id: 'hon-gry', name: 'Sonic Gray Pearl', hex: '#94a3b8', isDark: false },
      { id: 'hon-red', name: 'Rallye Crimson Red', hex: '#e11d48', isDark: true }
    ],
    'Ford': [
      { id: 'for-blk', name: 'Shadow Charcoal Black', hex: '#171717', isDark: true },
      { id: 'for-wht', name: 'Oxford Arctic White', hex: '#f8fafc', isDark: false },
      { id: 'for-blu', name: 'Atlas Deep Metallic Blue', hex: '#1e40af', isDark: true },
      { id: 'for-gry', name: 'Carbonized Silver Gunmetal', hex: '#4b5563', isDark: true },
      { id: 'for-red', name: 'Rapid Metallic Ruby Red', hex: '#991b1b', isDark: true }
    ],
    'Tesla': [
      { id: 'tes-blk', name: 'Solid Stealth Black', hex: '#0a0a0a', isDark: true },
      { id: 'tes-wht', name: 'Ultra Multi-Coat White', hex: '#f4f4f5', isDark: false },
      { id: 'tes-gry', name: 'Midnight Silver Metallic', hex: '#3f3f46', isDark: true },
      { id: 'tes-red', name: 'Ultra Deep Crimson Red', hex: '#881337', isDark: true },
      { id: 'tes-blu', name: 'Deep Sea Metallic Blue', hex: '#1e3a8a', isDark: true }
    ],
    'BMW': [
      { id: 'bmw-blk', name: 'Black Sapphire Metallic', hex: '#18181b', isDark: true },
      { id: 'bmw-wht', name: 'Alpine Frozen Matte White', hex: '#f3f4f6', isDark: false },
      { id: 'bmw-blu', name: 'Portimao Deep Racing Blue', hex: '#1d4ed8', isDark: true },
      { id: 'bmw-gry', name: 'Brooklyn Oxide Grey Accent', hex: '#cbd5e1', isDark: false },
      { id: 'bmw-grn', name: 'Isle of Man Green Pearl', hex: '#064e3b', isDark: true }
    ],
    'Mercedes-Benz': [
      { id: 'mer-blk', name: 'Obsidian Jet Black Metallic', hex: '#09090b', isDark: true },
      { id: 'mer-wht', name: 'Polar Satin White Paint', hex: '#fafafa', isDark: false },
      { id: 'mer-gry', name: 'Selinite Magno Matte Grey', hex: '#52525b', isDark: true },
      { id: 'mer-blu', name: 'Spectral Metallic Ocean Blue', hex: '#1e40af', isDark: true },
      { id: 'mer-red', name: 'Patagonia Premium Red', hex: '#dc2626', isDark: true }
    ],
    'Audi': [
      { id: 'aud-blk', name: 'Mythos Deep Black Metallic', hex: '#1e293b', isDark: true },
      { id: 'aud-wht', name: 'Glacier Quartz White Metallic', hex: '#f1f5f9', isDark: false },
      { id: 'aud-gry', name: 'Nardo Glossy Concrete Grey', hex: '#64748b', isDark: true },
      { id: 'aud-blu', name: 'Navarra Deep Blue Pearl', hex: '#1e3a8a', isDark: true },
      { id: 'aud-red', name: 'Tango Crimson Metallic', hex: '#b91c1c', isDark: true }
    ],
    'Chevrolet': [
      { id: 'che-blk', name: 'Carbon Black Flash Metallic', hex: '#1c1917', isDark: true },
      { id: 'che-wht', name: 'Summit Gloss Glacier White', hex: '#fafaf9', isDark: false },
      { id: 'che-red', name: 'Torch Hot Track Red', hex: '#e11d48', isDark: true },
      { id: 'che-gry', name: 'Sharkskin Deep Metallic', hex: '#78716c', isDark: true },
      { id: 'che-blu', name: 'Riptide Electric Blue', hex: '#0284c7', isDark: true }
    ],
    'Nissan': [
      { id: 'nis-blk', name: 'Super Obsidian Black Coat', hex: '#14532d', isDark: true },
      { id: 'nis-wht', name: 'Everest White Tri-Coat', hex: '#fdba74', isDark: false }, // White metallic tint
      { id: 'nis-gry', name: 'Gun Metallic Satin Gray', hex: '#44403c', isDark: true },
      { id: 'nis-org', name: 'Monarch Orange Metallic', hex: '#ea580c', isDark: true },
      { id: 'nis-red', name: 'Scarlet Ember Pearl', hex: '#9f1239', isDark: true }
    ],
    'Lexus': [
      { id: 'lex-blk', name: 'Caviar Deep Black Metallic', hex: '#1e293b', isDark: true },
      { id: 'lex-wht', name: 'Eminent Glacier White Pearl', hex: '#ffffff', isDark: false },
      { id: 'lex-sil', name: 'Iridium Satin Silver Metallic', hex: '#d1d5db', isDark: false },
      { id: 'lex-blu', name: 'Ultrasonic Blue Mica Paint', hex: '#2563eb', isDark: true },
      { id: 'lex-cop', name: 'Copper Crest Metallic Shine', hex: '#b45309', isDark: true }
    ]
  };

  // Provide defaults if not found
  const matched = brandColors[brandName];
  if (matched) return matched;

  return [
    { id: 'def-blk', name: 'Piano Black', hex: '#1c1917', isDark: true },
    { id: 'def-wht', name: 'Chalk White', hex: '#fafaf9', isDark: false },
    { id: 'def-gry', name: 'Silver Slate', hex: '#78716c', isDark: true },
    { id: 'def-blu', name: 'Oceanic Blue', hex: '#0369a1', isDark: true },
    { id: 'def-red', name: 'Guards Red', hex: '#b91c1c', isDark: true }
  ];
};

// Complete vehicle configurations
export const brands: Brand[] = [
  {
    id: 'b-toyota',
    name: 'Toyota',
    models: [
      { id: 'toy-camry', name: 'Camry Hybrid', type: 'sedan', years: generateYears('sedan'), colors: getColorsForBrand('Toyota') },
      { id: 'toy-rav4', name: 'RAV4 Crossover', type: 'suv', years: generateYears('suv'), colors: getColorsForBrand('Toyota') },
      { id: 'toy-prius', name: 'Prius Prime EV', type: 'ev', years: generateYears('ev'), colors: getColorsForBrand('Toyota') },
      { id: 'toy-tacoma', name: 'Tacoma DualCab', type: 'truck', years: generateYears('truck'), colors: getColorsForBrand('Toyota') },
      { id: 'toy-supra', name: 'GR Supra Coupe', type: 'coupe', years: generateYears('coupe'), colors: getColorsForBrand('Toyota') },
    ],
  },
  {
    id: 'b-honda',
    name: 'Honda',
    models: [
      { id: 'hon-accord', name: 'Accord Touring', type: 'sedan', years: generateYears('sedan'), colors: getColorsForBrand('Honda') },
      { id: 'hon-civic', name: 'Civic Type R', type: 'coupe', years: generateYears('coupe'), colors: getColorsForBrand('Honda') },
      { id: 'hon-crv', name: 'CR-V Executive', type: 'suv', years: generateYears('suv'), colors: getColorsForBrand('Honda') },
      { id: 'hon-pilot', name: 'Pilot AWD SUV', type: 'suv', years: generateYears('suv'), colors: getColorsForBrand('Honda') },
      { id: 'hon-nsx', name: 'NSX Super Hybrid', type: 'coupe', years: generateYears('coupe'), colors: getColorsForBrand('Honda') },
    ],
  },
  {
    id: 'b-ford',
    name: 'Ford',
    models: [
      { id: 'for-mustang', name: 'Mustang Dark Horse', type: 'coupe', years: generateYears('coupe'), colors: getColorsForBrand('Ford') },
      { id: 'for-f150', name: 'F-150 Lightning EV', type: 'truck', years: generateYears('truck'), colors: getColorsForBrand('Ford') },
      { id: 'for-explorer', name: 'Explorer Active', type: 'suv', years: generateYears('suv'), colors: getColorsForBrand('Ford') },
      { id: 'for-mache', name: 'Mustang Mach-E GT', type: 'ev', years: generateYears('ev'), colors: getColorsForBrand('Ford') },
      { id: 'for-bronco', name: 'Bronco Badlands 4x4', type: 'suv', years: generateYears('suv'), colors: getColorsForBrand('Ford') },
    ],
  },
  {
    id: 'b-tesla',
    name: 'Tesla',
    models: [
      { id: 'tes-models', name: 'Model S Plaid', type: 'ev', years: generateYears('ev'), colors: getColorsForBrand('Tesla') },
      { id: 'tes-model3', name: 'Model 3 Highland', type: 'ev', years: generateYears('ev'), colors: getColorsForBrand('Tesla') },
      { id: 'tes-modelx', name: 'Model X Falcon', type: 'ev', years: generateYears('ev'), colors: getColorsForBrand('Tesla') },
      { id: 'tes-modely', name: 'Model Y Juniper', type: 'ev', years: generateYears('ev'), colors: getColorsForBrand('Tesla') },
      { id: 'tes-cyber', name: 'Cybertruck Tri-Motor', type: 'truck', years: generateYears('truck'), colors: getColorsForBrand('Tesla').map(c => c.name.includes('Black') ? c : { ...c, hex: '#94a3b8', name: 'Stainless Steel Gloss' }) },
    ],
  },
  {
    id: 'b-bmw',
    name: 'BMW',
    models: [
      { id: 'bmw-3ser', name: '3 Series Sedan', type: 'sedan', years: generateYears('sedan'), colors: getColorsForBrand('BMW') },
      { id: 'bmw-5ser', name: 'i5 All-Electric', type: 'ev', years: generateYears('ev'), colors: getColorsForBrand('BMW') },
      { id: 'bmw-m4', name: 'M4 Competition Coupe', type: 'coupe', years: generateYears('coupe'), colors: getColorsForBrand('BMW') },
      { id: 'bmw-x5', name: 'X5 SAV Sports SUV', type: 'suv', years: generateYears('suv'), colors: getColorsForBrand('BMW') },
      { id: 'bmw-i8', name: 'i8 Hybrid Supercar', type: 'coupe', years: generateYears('coupe'), colors: getColorsForBrand('BMW') },
    ],
  },
  {
    id: 'b-mercedes',
    name: 'Mercedes-Benz',
    models: [
      { id: 'mer-ccls', name: 'C-Class AMG-Line', type: 'sedan', years: generateYears('sedan'), colors: getColorsForBrand('Mercedes-Benz') },
      { id: 'mer-eqs', name: 'EQS Hyper SUV', type: 'ev', years: generateYears('ev'), colors: getColorsForBrand('Mercedes-Benz') },
      { id: 'mer-gwag', name: 'G 63 AMG Wagon', type: 'suv', years: generateYears('suv'), colors: getColorsForBrand('Mercedes-Benz') },
      { id: 'mer-scls', name: 'S-Class Exclusive Executive', type: 'sedan', years: generateYears('sedan'), colors: getColorsForBrand('Mercedes-Benz') },
      { id: 'mer-gt', name: 'AMG GT Coupe DualDoor', type: 'coupe', years: generateYears('coupe'), colors: getColorsForBrand('Mercedes-Benz') },
    ],
  },
  {
    id: 'b-audi',
    name: 'Audi',
    models: [
      { id: 'aud-a4', name: 'A4 Sedan Sportback', type: 'sedan', years: generateYears('sedan'), colors: getColorsForBrand('Audi') },
      { id: 'aud-q5', name: 'Q5 SUV S-line', type: 'suv', years: generateYears('suv'), colors: getColorsForBrand('Audi') },
      { id: 'aud-a7', name: 'A7 Premium Coupeback', type: 'sedan', years: generateYears('sedan'), colors: getColorsForBrand('Audi') },
      { id: 'aud-etron', name: 'e-tron GT Sport EV', type: 'ev', years: generateYears('ev'), colors: getColorsForBrand('Audi') },
      { id: 'aud-r8', name: 'R8 V10 Quattro Coupe', type: 'coupe', years: generateYears('coupe'), colors: getColorsForBrand('Audi') },
    ],
  },
  {
    id: 'b-chevrolet',
    name: 'Chevrolet',
    models: [
      { id: 'che-corvette', name: 'Corvette Z06 Mid-Engine', type: 'coupe', years: generateYears('coupe'), colors: getColorsForBrand('Chevrolet') },
      { id: 'che-camaro', name: 'Camaro ZL1 Muscle Coupe', type: 'coupe', years: generateYears('coupe'), colors: getColorsForBrand('Chevrolet') },
      { id: 'che-silverado', name: 'Silverado 1500 QuadCab', type: 'truck', years: generateYears('truck'), colors: getColorsForBrand('Chevrolet') },
      { id: 'che-tahoe', name: 'Tahoe Premium V8 SUV', type: 'suv', years: generateYears('suv'), colors: getColorsForBrand('Chevrolet') },
      { id: 'che-bolt', name: 'Bolt EV Crossover', type: 'ev', years: generateYears('ev'), colors: getColorsForBrand('Chevrolet') },
    ],
  },
  {
    id: 'b-nissan',
    name: 'Nissan',
    models: [
      { id: 'nis-gtr', name: 'GT-R Nismo Legend', type: 'coupe', years: generateYears('coupe'), colors: getColorsForBrand('Nissan') },
      { id: 'nis-altima', name: 'Altima VC-Turbo', type: 'sedan', years: generateYears('sedan'), colors: getColorsForBrand('Nissan') },
      { id: 'nis-rogue', name: 'Rogue Crossover SV', type: 'suv', years: generateYears('suv'), colors: getColorsForBrand('Nissan') },
      { id: 'nis-path', name: 'Pathfinder 4WD SUV', type: 'suv', years: generateYears('suv'), colors: getColorsForBrand('Nissan') },
      { id: 'nis-z', name: 'Nissan Z Proto Sport', type: 'coupe', years: generateYears('coupe'), colors: getColorsForBrand('Nissan') },
    ],
  },
  {
    id: 'b-lexus',
    name: 'Lexus',
    models: [
      { id: 'lex-is', name: 'IS 500 F-Sport', type: 'sedan', years: generateYears('sedan'), colors: getColorsForBrand('Lexus') },
      { id: 'lex-rx', name: 'RX 500h SUV Hybrid', type: 'suv', years: generateYears('suv'), colors: getColorsForBrand('Lexus') },
      { id: 'lex-lc500', name: 'LC 500 V8 Luxury Coupe', type: 'coupe', years: generateYears('coupe'), colors: getColorsForBrand('Lexus') },
      { id: 'lex-es', name: 'ES 350 Luxury Sedan', type: 'sedan', years: generateYears('sedan'), colors: getColorsForBrand('Lexus') },
      { id: 'lex-lx', name: 'LX 600 VIP Prestige SUV', type: 'suv', years: generateYears('suv'), colors: getColorsForBrand('Lexus') },
    ],
  }
];

export const mockSavedConfigurations: SavedConfiguration[] = [
  {
    id: 'saved-1',
    name: 'My Stealth Model S',
    brand: 'Tesla',
    model: 'Model S Plaid',
    year: 2026,
    trim: 'Performance Plaid',
    colorName: 'Solid Stealth Black',
    colorHex: '#0a0a0a',
    tintValues: {
      windshield: 70,
      frontDriver: 20,
      frontPassenger: 20,
      rearDriver: 5,
      rearPassenger: 5,
      rearWindshield: 5,
      sunroof: 15
    },
    createdAt: '2026-07-08T14:32:00Z'
  },
  {
    id: 'saved-2',
    name: 'Sleek M4 Coupe',
    brand: 'BMW',
    model: 'M4 Competition Coupe',
    year: 2025,
    trim: 'Dynamic Sport',
    colorName: 'Alpine Frozen Matte White',
    colorHex: '#f3f4f6',
    tintValues: {
      windshield: 100,
      frontDriver: 35,
      frontPassenger: 35,
      rearDriver: 15,
      rearPassenger: 15,
      rearWindshield: 15,
      sunroof: 5
    },
    createdAt: '2026-07-09T08:15:00Z'
  }
];

export const mockDashboardStats = {
  totalConfigurations: 1248,
  averageTintPercentage: 35,
  popularVehicles: [
    { name: 'Tesla Model S Plaid', count: 342, percentage: 27 },
    { name: 'BMW M4 Competition', count: 211, percentage: 17 },
    { name: 'Toyota GR Supra', count: 184, percentage: 15 },
    { name: 'Ford F-150 Lightning', count: 142, percentage: 11 },
    { name: 'Mercedes G 63 AMG', count: 112, percentage: 9 }
  ],
  mostUsedTintLevels: [
    { vlt: '5% (Limo)', percentage: 34, colorClass: 'bg-zinc-950' },
    { vlt: '15% (Dark)', percentage: 25, colorClass: 'bg-zinc-800' },
    { vlt: '35% (Medium)', percentage: 21, colorClass: 'bg-zinc-600' },
    { vlt: '50% (Light)', percentage: 12, colorClass: 'bg-zinc-400' },
    { vlt: '70%+ (Clear)', percentage: 8, colorClass: 'bg-zinc-200' }
  ],
  recentActivity: [
    { id: 'act-1', action: 'Created Configuration', vehicle: 'Tesla Model 3 Highland', tint: '20% All-Around', user: 'Mark D.', time: '2 mins ago' },
    { id: 'act-2', action: 'Saved Preset', vehicle: 'Porsche Config Inspired Cayenne', tint: 'Limo Blackout', user: 'Sarah K.', time: '12 mins ago' },
    { id: 'act-3', action: 'Created Configuration', vehicle: 'Toyota Tacoma DualCab', tint: '35% Front, 15% Rear', user: 'John M.', time: '45 mins ago' },
    { id: 'act-4', action: 'Generated AI Preview', vehicle: 'Audi e-tron GT Sport', tint: '50% Windshield, 5% Side', user: 'Alex H.', time: '1 hour ago' }
  ]
};
