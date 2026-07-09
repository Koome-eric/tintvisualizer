export interface CarColor {
  id: string;
  name: string;
  hex: string; // Hex code for visualizer backplate / vehicle fill
  isDark: boolean; // Flag to determine contrast for text overlays
}

export interface CarTrim {
  id: string;
  name: string;
  priceDelta: number;
}

export interface CarYear {
  id: string;
  year: number;
  trims: CarTrim[];
}

export interface CarModel {
  id: string;
  name: string;
  type: 'sedan' | 'suv' | 'truck' | 'coupe' | 'ev';
  years: CarYear[];
  colors: CarColor[];
}

export interface Brand {
  id: string;
  name: string;
  models: CarModel[];
}

export interface TintValues {
  windshield: number;       // VLT % (Visible Light Transmission), e.g. 100% is clear, 5% is blacked out
  frontDriver: number;
  frontPassenger: number;
  rearDriver: number;
  rearPassenger: number;
  rearWindshield: number;
  sunroof: number;
}

export interface SavedConfiguration {
  id: string;
  name: string;
  brand: string;
  model: string;
  year: number;
  trim: string;
  colorName: string;
  colorHex: string;
  tintValues: TintValues;
  createdAt: string;
}

export type ViewType = 'side' | 'front' | 'rear';
