import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Car, Palette, Sliders, Calendar } from 'lucide-react';
import { Brand, CarModel, CarYear, CarTrim, CarColor } from '../types';

interface VehicleConfiguratorProps {
  brands: Brand[];
  selectedBrand: Brand | null;
  selectedModel: CarModel | null;
  selectedYear: CarYear | null;
  selectedTrim: CarTrim | null;
  selectedColor: CarColor | null;
  onBrandChange: (brand: Brand) => void;
  onModelChange: (model: CarModel) => void;
  onYearChange: (year: CarYear) => void;
  onTrimChange: (trim: CarTrim) => void;
  onColorChange: (color: CarColor) => void;
}

export default function VehicleConfigurator({
  brands,
  selectedBrand,
  selectedModel,
  selectedYear,
  selectedTrim,
  selectedColor,
  onBrandChange,
  onModelChange,
  onYearChange,
  onTrimChange,
  onColorChange
}: VehicleConfiguratorProps) {
  // Cascading lists
  const models = selectedBrand ? selectedBrand.models : [];
  const years = selectedModel ? selectedModel.years : [];
  const trims = selectedYear ? selectedYear.trims : [];
  const colors = selectedModel ? selectedModel.colors : [];

  return (
    <div className="w-full bg-zinc-950/60 border border-zinc-800/80 rounded-2xl p-6 backdrop-blur-md shadow-xl">
      <div className="flex items-center gap-2 mb-6 border-b border-zinc-900 pb-4">
        <Car className="w-5 h-5 text-blue-500" />
        <h2 className="text-lg font-sans font-semibold text-white tracking-wide">Vehicle Configurator</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* 1. Brand Selection */}
        <div className="flex flex-col gap-1.5">
          <label className="text-zinc-400 text-xs font-mono tracking-wider uppercase">Brand</label>
          <div className="relative">
            <select
              value={selectedBrand?.id || ''}
              onChange={(e) => {
                const found = brands.find(b => b.id === e.target.value);
                if (found) onBrandChange(found);
              }}
              className="w-full bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-3 text-sm text-zinc-200 focus:outline-hidden focus:border-blue-500 transition-colors cursor-pointer appearance-none"
            >
              <option value="" disabled>Select Brand</option>
              {brands.map((b) => (
                <option key={b.id} value={b.id}>{b.name}</option>
              ))}
            </select>
            <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 pointer-events-none" />
          </div>
        </div>

        {/* 2. Model Selection */}
        <div className="flex flex-col gap-1.5">
          <label className="text-zinc-400 text-xs font-mono tracking-wider uppercase">Model</label>
          <div className="relative">
            <select
              value={selectedModel?.id || ''}
              disabled={!selectedBrand}
              onChange={(e) => {
                const found = models.find(m => m.id === e.target.value);
                if (found) onModelChange(found);
              }}
              className="w-full bg-zinc-900 border border-zinc-800 disabled:opacity-50 disabled:cursor-not-allowed rounded-xl px-4 py-3 text-sm text-zinc-200 focus:outline-hidden focus:border-blue-500 transition-colors cursor-pointer appearance-none"
            >
              <option value="" disabled>Select Model</option>
              {models.map((m) => (
                <option key={m.id} value={m.id}>{m.name}</option>
              ))}
            </select>
            <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 pointer-events-none" />
          </div>
        </div>

        {/* 3. Year Selection */}
        <div className="flex flex-col gap-1.5">
          <label className="text-zinc-400 text-xs font-mono tracking-wider uppercase">Year</label>
          <div className="relative">
            <select
              value={selectedYear?.id || ''}
              disabled={!selectedModel}
              onChange={(e) => {
                const found = years.find(y => y.id === e.target.value);
                if (found) onYearChange(found);
              }}
              className="w-full bg-zinc-900 border border-zinc-800 disabled:opacity-50 disabled:cursor-not-allowed rounded-xl px-4 py-3 text-sm text-zinc-200 focus:outline-hidden focus:border-blue-500 transition-colors cursor-pointer appearance-none"
            >
              <option value="" disabled>Select Year</option>
              {years.map((y) => (
                <option key={y.id} value={y.id}>{y.year}</option>
              ))}
            </select>
            <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 pointer-events-none" />
          </div>
        </div>

        {/* 4. Trim Selection */}
        <div className="flex flex-col gap-1.5">
          <label className="text-zinc-400 text-xs font-mono tracking-wider uppercase">Trim Level</label>
          <div className="relative">
            <select
              value={selectedTrim?.id || ''}
              disabled={!selectedYear}
              onChange={(e) => {
                const found = trims.find(t => t.id === e.target.value);
                if (found) onTrimChange(found);
              }}
              className="w-full bg-zinc-900 border border-zinc-800 disabled:opacity-50 disabled:cursor-not-allowed rounded-xl px-4 py-3 text-sm text-zinc-200 focus:outline-hidden focus:border-blue-500 transition-colors cursor-pointer appearance-none"
            >
              <option value="" disabled>Select Trim</option>
              {trims.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name} {t.priceDelta > 0 ? `(+$${t.priceDelta.toLocaleString()})` : ''}
                </option>
              ))}
            </select>
            <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Color Selection Swatch Block */}
      {selectedModel && colors.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-6 border-t border-zinc-900 pt-5 flex flex-col gap-3"
        >
          <div className="flex items-center gap-1.5">
            <Palette className="w-4 h-4 text-blue-400" />
            <span className="text-xs font-mono uppercase tracking-wider text-zinc-400">Exterior Color</span>
          </div>

          <div className="flex flex-wrap gap-4 items-center">
            <div className="flex gap-2.5">
              {colors.map((color) => {
                const isSelected = selectedColor?.id === color.id;
                return (
                  <button
                    key={color.id}
                    onClick={() => onColorChange(color)}
                    style={{ backgroundColor: color.hex }}
                    className={`w-9 h-9 rounded-full relative cursor-pointer shadow-md transition-all duration-300 hover:scale-110 flex items-center justify-center ${
                      isSelected ? 'ring-2 ring-blue-500 ring-offset-2 ring-offset-zinc-950 scale-105' : 'ring-1 ring-white/10'
                    }`}
                    title={color.name}
                  >
                    {isSelected && (
                      <span className={`w-2 h-2 rounded-full ${color.isDark ? 'bg-white' : 'bg-black'}`} />
                    )}
                  </button>
                );
              })}
            </div>
            
            <AnimatePresence mode="wait">
              {selectedColor && (
                <motion.span
                  key={selectedColor.id}
                  initial={{ opacity: 0, x: -5 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 5 }}
                  className="text-sm font-sans font-medium text-zinc-200"
                >
                  {selectedColor.name}
                </motion.span>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      )}

      {/* Mini spec bar */}
      {selectedBrand && selectedModel && selectedYear && selectedTrim && selectedColor && (
        <div className="mt-5 p-3 rounded-xl bg-zinc-900/40 border border-zinc-900 text-xs font-mono flex flex-wrap justify-between items-center text-zinc-500 gap-2">
          <div className="flex gap-2 items-center text-zinc-400">
            <span className="text-blue-400 font-semibold">{selectedYear.year}</span>
            <span>•</span>
            <span>{selectedBrand.name} {selectedModel.name}</span>
            <span>•</span>
            <span className="text-zinc-300">{selectedTrim.name}</span>
          </div>
          <div className="text-zinc-400">
            Selected Paint: <span className="font-sans font-medium text-zinc-200">{selectedColor.name}</span>
          </div>
        </div>
      )}
    </div>
  );
}
