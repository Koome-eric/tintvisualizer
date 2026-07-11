import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Save, Trash2, Calendar, FileDown, CheckCircle2, ChevronRight, Sliders, Car } from 'lucide-react';
import { SavedConfiguration, Brand, CarModel, CarYear, CarTrim, CarColor, TintValues } from '../types';

interface SavedConfigsProps {
  savedConfigs: SavedConfiguration[];
  selectedBrand: Brand | null;
  selectedModel: CarModel | null;
  selectedYear: CarYear | null;
  selectedTrim: CarTrim | null;
  selectedColor: CarColor | null;
  tintValues: TintValues;
  onSaveConfig: (name: string) => void;
  onLoadConfig: (config: SavedConfiguration) => void;
  onDeleteConfig: (id: string) => void;
}

export default function SavedConfigs({
  savedConfigs,
  selectedBrand,
  selectedModel,
  selectedYear,
  selectedTrim,
  selectedColor,
  tintValues,
  onSaveConfig,
  onLoadConfig,
  onDeleteConfig
}: SavedConfigsProps) {
  const [configName, setConfigName] = useState('');
  const [showSavedFeedback, setShowSavedFeedback] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!configName.trim() || !selectedModel || !selectedBrand) return;

    onSaveConfig(configName.trim());
    setConfigName('');
    setShowSavedFeedback(true);
    setTimeout(() => setShowSavedFeedback(false), 3000);
  };

  // Check if save is possible (active vehicle must be fully configured)
  const isSaveable = selectedBrand && selectedModel && selectedYear && selectedTrim && selectedColor;

  return (
    <div className="w-full bg-zinc-950/40 border border-zinc-800/60 rounded-2xl p-6 backdrop-blur-md shadow-xl flex flex-col gap-6">
      
      {/* Header */}
      <div className="flex justify-between items-center border-b border-zinc-900 pb-4">
        <div className="flex items-center gap-2">
          <Save className="w-5 h-5 text-blue-500" />
          <h2 className="text-lg font-sans font-semibold text-white tracking-wide">Saved Tint Builds</h2>
        </div>
        <span className="text-xs font-mono text-zinc-500">
          {savedConfigs.length} Builds Stored
        </span>
      </div>

      {/* SAVE FORM CONTAINER */}
      <div className="p-4 rounded-xl bg-zinc-900/40 border border-zinc-900/80">
        <h3 className="text-xs font-mono uppercase tracking-wider text-zinc-400 mb-3 flex items-center gap-1.5">
          <FileDown className="w-3.5 h-3.5 text-blue-400" />
          Save Active Specification
        </h3>

        {isSaveable ? (
          <form onSubmit={handleSubmit} className="flex flex-col gap-3">
            <div className="flex flex-col gap-1.5">
              <span className="text-[11px] font-sans text-zinc-500">
                You are saving the <span className="text-zinc-300 font-semibold">{selectedYear.year} {selectedBrand.name} {selectedModel.name}</span> in <span className="text-zinc-300 font-semibold">{selectedColor.name}</span> with custom tints.
              </span>
              <div className="flex gap-2 mt-1">
                <input
                  type="text"
                  required
                  placeholder="e.g. My Stealthy Weekend Cruiser"
                  value={configName}
                  onChange={(e) => setConfigName(e.target.value)}
                  className="flex-1 bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-2.5 text-xs text-zinc-200 placeholder-zinc-600 focus:outline-hidden focus:border-blue-500 transition-colors"
                />
                <button
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-500 text-white rounded-xl px-4 py-2.5 text-xs font-medium flex items-center gap-1.5 transition-all active:scale-98 cursor-pointer shadow-md shadow-blue-500/10"
                >
                  <Save className="w-3.5 h-3.5" />
                  Save Spec
                </button>
              </div>
            </div>

            <AnimatePresence>
              {showSavedFeedback && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="text-[11px] font-mono text-emerald-400 flex items-center gap-1.5 bg-emerald-950/25 border border-emerald-900/30 p-2 rounded-lg mt-1"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Spec successfully saved to database (Prisma Record generated)!
                </motion.div>
              )}
            </AnimatePresence>
          </form>
        ) : (
          <div className="text-xs font-sans text-zinc-500 py-2 leading-relaxed">
            Please select a brand, model, year, trim, and color in the <span className="text-zinc-400 font-medium">Vehicle Configurator</span> above to save your custom tint layout.
          </div>
        )}
      </div>

      {/* SAVED SPECS INDEX LIST */}
      <div className="flex flex-col gap-3">
        <h3 className="text-xs font-mono uppercase tracking-wider text-zinc-400 mb-1 flex items-center gap-1.5">
          <Car className="w-3.5 h-3.5 text-indigo-400" />
          My Saved Builds (Local Database)
        </h3>

        {savedConfigs.length === 0 ? (
          <div className="text-xs font-sans text-zinc-600 text-center py-6 border border-dashed border-zinc-900 rounded-xl">
            No saved builds found. Your custom configurations will appear here.
          </div>
        ) : (
          <div className="flex flex-col gap-3 max-h-[350px] overflow-y-auto pr-1">
            {savedConfigs.map((config) => (
              <motion.div
                key={config.id}
                layoutId={config.id}
                className="group p-3.5 rounded-xl bg-zinc-900/50 border border-zinc-900 hover:border-zinc-800 transition-all flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 relative overflow-hidden"
              >
                {/* Visual backplate swatch line on left side */}
                <div
                  className="absolute left-0 top-0 bottom-0 w-1"
                  style={{ backgroundColor: config.colorHex }}
                />

                <div className="flex flex-col gap-1.5 pl-2">
                  <div className="flex items-center gap-2">
                    <h4 className="text-xs font-sans font-semibold text-white group-hover:text-blue-400 transition-colors">
                      {config.name}
                    </h4>
                    <span className="text-[9px] font-mono bg-zinc-950 px-1.5 py-0.5 rounded text-zinc-500">
                      ID: {config.id.slice(0, 6)}
                    </span>
                  </div>

                  <div className="text-[10px] font-mono text-zinc-400 flex flex-wrap items-center gap-x-2 gap-y-0.5">
                    <span className="text-blue-400 font-semibold">{config.year}</span>
                    <span className="text-zinc-600">•</span>
                    <span>{config.brand} {config.model}</span>
                    <span className="text-zinc-600">•</span>
                    <span>{config.trim}</span>
                  </div>

                  {/* Tiny horizontal VLT indicators */}
                  <div className="flex gap-2.5 text-[9px] font-mono text-zinc-500 mt-1">
                    <span className="flex items-center gap-0.5">
                      Front: <span className="text-zinc-300 font-medium">{config.tintValues.frontDriver}%</span>
                    </span>
                    <span>/</span>
                    <span className="flex items-center gap-0.5">
                      Rear: <span className="text-zinc-300 font-medium">{config.tintValues.rearDriver}%</span>
                    </span>
                    <span>/</span>
                    <span className="flex items-center gap-0.5">
                      Windshield: <span className="text-zinc-300 font-medium">{config.tintValues.windshield}%</span>
                    </span>
                  </div>
                </div>

                {/* Operations */}
                <div className="flex gap-2 w-full sm:w-auto self-end sm:self-center justify-end border-t border-zinc-950 sm:border-0 pt-2 sm:pt-0">
                  <button
                    onClick={() => onLoadConfig(config)}
                    className="flex-1 sm:flex-none px-3 py-1.5 rounded-lg bg-zinc-950 hover:bg-zinc-800 text-[11px] font-sans font-medium text-zinc-300 border border-zinc-800 hover:text-white transition-colors flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <span>Load Spec</span>
                    <ChevronRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                  </button>
                  <button
                    onClick={() => onDeleteConfig(config.id)}
                    className="p-1.5 rounded-lg bg-zinc-950/20 hover:bg-rose-950/40 text-zinc-600 hover:text-rose-400 border border-zinc-900 hover:border-rose-900 transition-colors cursor-pointer"
                    title="Delete Spec"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
