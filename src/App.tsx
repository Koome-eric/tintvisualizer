import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Car, Sliders, Shield, FileDown, AreaChart, Eye, Settings, Sparkles, LogIn, ChevronDown, Check } from 'lucide-react';
import { Brand, CarModel, CarYear, CarTrim, CarColor, TintValues, SavedConfiguration, ViewType } from './types';
import { brands, mockSavedConfigurations } from './data/mockVehicles';

// Component imports
import VehicleConfigurator from './components/VehicleConfigurator';
import VehiclePreview from './components/VehiclePreview';
import TintControls from './components/TintControls';
import BeforeAfterSlider from './components/BeforeAfterSlider';
import SavedConfigs from './components/SavedConfigs';
import AiPreview from './components/AiPreview';
import AdminDashboard from './components/AdminDashboard';

export default function App() {
  // Navigation & Page mode states
  const [activeTab, setActiveTab] = useState<'configurator' | 'admin'>('configurator');

  // Pre-load initial vehicle (Tesla Model S Plaid 2026) to prevent empty state
  const initialBrand = brands.find(b => b.id === 'b-tesla') || brands[0];
  const initialModel = initialBrand.models.find(m => m.id === 'tes-models') || initialBrand.models[0];
  const initialYear = initialModel.years.find(y => y.year === 2026) || initialModel.years[0];
  const initialTrim = initialYear.trims.find(t => t.name.includes('Plaid')) || initialYear.trims[0];
  const initialColor = initialModel.colors.find(c => c.name.includes('Black')) || initialModel.colors[0];

  // Configurator selection states
  const [selectedBrand, setSelectedBrand] = useState<Brand | null>(initialBrand);
  const [selectedModel, setSelectedModel] = useState<CarModel | null>(initialModel);
  const [selectedYear, setSelectedYear] = useState<CarYear | null>(initialYear);
  const [selectedTrim, setSelectedTrim] = useState<CarTrim | null>(initialTrim);
  const [selectedColor, setSelectedColor] = useState<CarColor | null>(initialColor);

  // Active view: side, front, rear
  const [activeView, setActiveView] = useState<ViewType>('side');

  // Window Tint percentages (VLT %)
  // Defaults: 70% windshield (subtle safety tint), 20% driver side, 5% rear and rear windshield
  const [tintValues, setTintValues] = useState<TintValues>({
    windshield: 70,
    frontDriver: 20,
    frontPassenger: 20,
    rearDriver: 5,
    rearPassenger: 5,
    rearWindshield: 5,
    sunroof: 15
  });

  // Saved specifications state loaded from localStorage with initial seeds as fallback
  const [savedConfigs, setSavedConfigs] = useState<SavedConfiguration[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem('tintvision_specs');
    if (stored) {
      try {
        setSavedConfigs(JSON.parse(stored));
      } catch (err) {
        setSavedConfigs(mockSavedConfigurations);
      }
    } else {
      setSavedConfigs(mockSavedConfigurations);
      localStorage.setItem('tintvision_specs', JSON.stringify(mockSavedConfigurations));
    }
  }, []);

  // Sync state helpers
  const handleBrandChange = (brand: Brand) => {
    setSelectedBrand(brand);
    // Cascade reset
    const firstModel = brand.models[0];
    setSelectedModel(firstModel);
    
    const firstYear = firstModel.years[0];
    setSelectedYear(firstYear);
    
    setSelectedTrim(firstYear.trims[0]);
    setSelectedColor(firstModel.colors[0]);
  };

  const handleModelChange = (model: CarModel) => {
    setSelectedModel(model);
    // Cascade reset
    const firstYear = model.years[0];
    setSelectedYear(firstYear);
    setSelectedTrim(firstYear.trims[0]);
    setSelectedColor(model.colors[0]);
  };

  const handleYearChange = (year: CarYear) => {
    setSelectedYear(year);
    // Reset trim
    setSelectedTrim(year.trims[0]);
  };

  const handleTrimChange = (trim: CarTrim) => {
    setSelectedTrim(trim);
  };

  const handleColorChange = (color: CarColor) => {
    setSelectedColor(color);
  };

  // Change individual tint slider
  const handleTintValueChange = (window: keyof TintValues, value: number) => {
    setTintValues(prev => ({
      ...prev,
      [window]: value
    }));
  };

  // Apply visual preset styles across all windows
  const handleApplyPreset = (preset: number | 'factory' | 'limo' | 'custom-split') => {
    if (preset === 'factory') {
      setTintValues({
        windshield: 100,
        frontDriver: 100,
        frontPassenger: 100,
        rearDriver: 100,
        rearPassenger: 100,
        rearWindshield: 100,
        sunroof: 100
      });
    } else if (preset === 'limo') {
      setTintValues({
        windshield: 70,
        frontDriver: 20,
        frontPassenger: 20,
        rearDriver: 5,
        rearPassenger: 5,
        rearWindshield: 5,
        sunroof: 15
      });
    } else if (typeof preset === 'number') {
      setTintValues({
        windshield: preset,
        frontDriver: preset,
        frontPassenger: preset,
        rearDriver: preset,
        rearPassenger: preset,
        rearWindshield: preset,
        sunroof: preset
      });
    }
  };

  // Save custom spec back to localStorage (Mocking Prisma SQL insert)
  const handleSaveConfig = (name: string) => {
    if (!selectedBrand || !selectedModel || !selectedYear || !selectedTrim || !selectedColor) return;

    const newConfig: SavedConfiguration = {
      id: `saved-${Date.now()}`,
      name,
      brand: selectedBrand.name,
      model: selectedModel.name,
      year: selectedYear.year,
      trim: selectedTrim.name,
      colorName: selectedColor.name,
      colorHex: selectedColor.hex,
      tintValues: { ...tintValues },
      createdAt: new Date().toISOString()
    };

    const updatedList = [newConfig, ...savedConfigs];
    setSavedConfigs(updatedList);
    localStorage.setItem('tintvision_specs', JSON.stringify(updatedList));
  };

  // Load configuration back into states
  const handleLoadConfig = (config: SavedConfiguration) => {
    // Attempt brand match
    const matchedBrand = brands.find(b => b.name === config.brand) || brands[0];
    setSelectedBrand(matchedBrand);

    const matchedModel = matchedBrand.models.find(m => m.name === config.model) || matchedBrand.models[0];
    setSelectedModel(matchedModel);

    const matchedYear = matchedModel.years.find(y => y.year === config.year) || matchedModel.years[0];
    setSelectedYear(matchedYear);

    const matchedTrim = matchedYear.trims.find(t => t.name === config.trim) || matchedYear.trims[0];
    setSelectedTrim(matchedTrim);

    const matchedColor = matchedModel.colors.find(c => c.name === config.colorName) || matchedModel.colors[0];
    setSelectedColor(matchedColor);

    // Apply exact custom saved tints
    setTintValues({ ...config.tintValues });

    // Instantly scroll previewer panel into view for smooth UX
    document.getElementById('previewer-panel')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleDeleteConfig = (id: string) => {
    const updatedList = savedConfigs.filter(c => c.id !== id);
    setSavedConfigs(updatedList);
    localStorage.setItem('tintvision_specs', JSON.stringify(updatedList));
  };

  return (
    <div className="min-h-screen bg-black text-zinc-100 font-sans selection:bg-blue-600/30 selection:text-blue-200">
      
      {/* 1. LUXURY NAVIGATION HEADER */}
      <header className="sticky top-0 z-40 w-full border-b border-zinc-900 bg-black/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
          
          {/* Logo & Slogan */}
          <div className="flex items-center gap-3">
            <div className="w-8.5 h-8.5 rounded-lg bg-linear-to-br from-blue-600 to-indigo-600 flex items-center justify-center shadow-lg shadow-blue-500/20">
              <Car className="w-5 h-5 text-white stroke-[2]" />
            </div>
            <div className="flex flex-col">
              <span className="text-sm font-sans font-bold tracking-tight text-white flex items-center gap-1">
                TintVision <span className="text-[10px] bg-blue-500/10 border border-blue-500/20 px-1.5 py-0.5 rounded text-blue-400 font-mono font-medium">DEMO</span>
              </span>
              <span className="text-[10px] font-sans text-zinc-500 font-light hidden sm:inline">See Your Vehicle Before You Tint It</span>
            </div>
          </div>

          {/* Navigation Action Buttons */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setActiveTab('configurator')}
              className={`px-3.5 py-2 rounded-xl text-xs font-medium transition-all cursor-pointer flex items-center gap-1.5 ${
                activeTab === 'configurator'
                  ? 'bg-zinc-900 text-white border border-zinc-800'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              <Sliders className="w-3.5 h-3.5 text-blue-400" />
              <span>Configurator</span>
            </button>

            <button
              onClick={() => setActiveTab('admin')}
              className={`px-3.5 py-2 rounded-xl text-xs font-medium transition-all cursor-pointer flex items-center gap-1.5 ${
                activeTab === 'admin'
                  ? 'bg-zinc-900 text-white border border-zinc-800'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              <AreaChart className="w-3.5 h-3.5 text-emerald-400" />
              <span>Admin Dashboard</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="pb-24">
        
        {/* Render Tab Views */}
        <AnimatePresence mode="wait">
          {activeTab === 'configurator' ? (
            <motion.div
              key="configurator-view"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.5 }}
            >
              {/* Interactive Core Platform */}
              <div className="max-w-7xl mx-auto px-4 md:px-6 mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* LEFT CONFIGURATION PANEL (7 Columns on large screens) */}
                <div className="lg:col-span-7 flex flex-col gap-6">
                  {/* Vehicle Selector */}
                  <VehicleConfigurator
                    brands={brands}
                    selectedBrand={selectedBrand}
                    selectedModel={selectedModel}
                    selectedYear={selectedYear}
                    selectedTrim={selectedTrim}
                    selectedColor={selectedColor}
                    onBrandChange={handleBrandChange}
                    onModelChange={handleModelChange}
                    onYearChange={handleYearChange}
                    onTrimChange={handleTrimChange}
                    onColorChange={handleColorChange}
                  />

                  {/* Window Sliders & Presets */}
                  <TintControls
                    tintValues={tintValues}
                    onTintValueChange={handleTintValueChange}
                    onApplyPreset={handleApplyPreset}
                  />

                  {/* Saved Specifications Form & List */}
                  <SavedConfigs
                    savedConfigs={savedConfigs}
                    selectedBrand={selectedBrand}
                    selectedModel={selectedModel}
                    selectedYear={selectedYear}
                    selectedTrim={selectedTrim}
                    selectedColor={selectedColor}
                    tintValues={tintValues}
                    onSaveConfig={handleSaveConfig}
                    onLoadConfig={handleLoadConfig}
                    onDeleteConfig={handleDeleteConfig}
                  />
                </div>

                {/* RIGHT VISUALIZER PREVIEW (5 Columns on large screens) */}
                <div id="previewer-panel" className="lg:col-span-5 flex flex-col gap-6 lg:sticky lg:top-24 h-fit">
                  {/* Real-time interactive vehicle render */}
                  <VehiclePreview
                    tintValues={tintValues}
                    selectedColor={selectedColor}
                    activeView={activeView}
                    onViewChange={setActiveView}
                    carType={selectedModel?.type}
                  />

                  {/* Before / After comparison slider */}
                  <BeforeAfterSlider
                    tintValues={tintValues}
                    selectedColor={selectedColor}
                    carType={selectedModel?.type || 'sedan'}
                  />

                  {/* AI Promo Module */}
                  <AiPreview />
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="admin-view"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.5 }}
              className="max-w-7xl mx-auto px-4 md:px-6 mt-8"
            >
              {/* Back CTA info link to configurator */}
              <div className="mb-6 flex justify-end">
                <button
                  onClick={() => setActiveTab('configurator')}
                  className="px-4 py-2 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-xs font-mono rounded-xl cursor-pointer transition-colors"
                >
                  &larr; Back to Configurator Visualizer
                </button>
              </div>

              {/* Complete analytics portal */}
              <AdminDashboard />
            </motion.div>
          )}
        </AnimatePresence>

      </main>

      {/* FOOTER */}
      <footer className="border-t border-zinc-900 bg-zinc-950/40 py-12 text-center text-xs text-zinc-500 font-sans">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded bg-blue-600/20 flex items-center justify-center">
              <Car className="w-3.5 h-3.5 text-blue-400" />
            </div>
            <span>© 2026 TintVision SaaS. All rights reserved.</span>
          </div>
          <div className="flex gap-4 font-mono">
            <a href="#privacy" className="hover:text-zinc-300">Privacy Spec</a>
            <span>•</span>
            <a href="#terms" className="hover:text-zinc-300">Prisma Schema Ref</a>
            <span>•</span>
            <a href="#dev" className="hover:text-zinc-300">Vite React Engine</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
