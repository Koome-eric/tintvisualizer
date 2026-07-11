import { motion } from 'framer-motion';
import { Sliders, Flame, Sun, Sparkles, AlertTriangle, Moon, Check } from 'lucide-react';
import { TintValues } from '../types';

interface TintControlsProps {
  tintValues: TintValues;
  onTintValueChange: (window: keyof TintValues, value: number) => void;
  onApplyPreset: (preset: number | 'factory' | 'limo' | 'custom-split') => void;
}

export default function TintControls({
  tintValues,
  onTintValueChange,
  onApplyPreset
}: TintControlsProps) {
  
  // Custom slider config metadata to display premium visual states
  const sliders: { key: keyof TintValues; label: string; desc: string }[] = [
    { key: 'windshield', label: 'Windshield VLT', desc: 'Front main windshield safety glass' },
    { key: 'frontDriver', label: 'Front Driver Side', desc: 'Driver view side window' },
    { key: 'frontPassenger', label: 'Front Passenger Side', desc: 'Passenger view side window' },
    { key: 'rearDriver', label: 'Rear Driver Side', desc: 'Rear row passenger left' },
    { key: 'rearPassenger', label: 'Rear Passenger Side', desc: 'Rear row passenger right' },
    { key: 'rearWindshield', label: 'Rear Windshield', desc: 'Main rear trunk window' },
    { key: 'sunroof', label: 'Sunroof Glass', desc: 'Overhead panoramic sun window' }
  ];

  // Helper to resolve tint classification label and text styling
  const getVltQuality = (vlt: number) => {
    if (vlt === 100) return { label: 'Factory Clear (100% VLT)', color: 'text-zinc-500', bg: 'bg-zinc-900/30' };
    if (vlt >= 70) return { label: 'Subtle Heat Rejection (70%+ VLT)', color: 'text-emerald-400', bg: 'bg-emerald-950/25 border-emerald-900/30' };
    if (vlt >= 35) return { label: 'Medium Compliance (35%-50% VLT)', color: 'text-blue-400', bg: 'bg-blue-950/25 border-blue-900/30' };
    if (vlt >= 15) return { label: 'Dark High Privacy (15%-20% VLT)', color: 'text-indigo-400', bg: 'bg-indigo-950/25 border-indigo-900/30' };
    return { label: 'Limo Blackout (5% VLT)', color: 'text-rose-400 animate-pulse', bg: 'bg-rose-950/25 border-rose-900/30' };
  };

  const presetValues: { label: string; value: number | 'factory' | 'limo' | 'custom-split'; desc: string }[] = [
    { label: 'Factory', value: 'factory', desc: 'Clear glass, 100% visible light transmission' },
    { label: '70%', value: 70, desc: 'Ultra-light heat protection compliance' },
    { label: '50%', value: 50, desc: 'Light shade, excellent night visibility' },
    { label: '35%', value: 35, desc: 'Industry standard medium tint' },
    { label: '20%', value: 20, desc: 'High privacy executive dark' },
    { label: '15%', value: 15, desc: 'Deep custom dark tint' },
    { label: '5%', value: 5, desc: 'Limo dark security glass' },
    { label: 'Stealth', value: 'limo', desc: '5% rear, 20% front, 70% windshield layout' }
  ];

  return (
    <div className="w-full bg-zinc-950/40 border border-zinc-800/60 rounded-2xl p-6 backdrop-blur-md shadow-xl flex flex-col gap-6">
      
      {/* Title block */}
      <div className="flex items-center gap-2 border-b border-zinc-900 pb-4">
        <Sliders className="w-5 h-5 text-blue-500" />
        <h2 className="text-lg font-sans font-semibold text-white tracking-wide">Tint Controls & Presets</h2>
      </div>

      {/* QUICK PRESETS PANEL */}
      <div>
        <div className="flex items-center gap-1.5 mb-3">
          <Sparkles className="w-4 h-4 text-amber-400" />
          <span className="text-xs font-mono uppercase tracking-wider text-zinc-400">Quick Tint Presets</span>
        </div>
        
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {presetValues.map((preset) => {
            // Determine active highlight
            let isCurrent = false;
            if (preset.value === 'factory') {
              isCurrent = Object.values(tintValues).every(v => v === 100);
            } else if (preset.value === 'limo') {
              isCurrent = tintValues.rearDriver === 5 && tintValues.frontDriver === 20 && tintValues.windshield === 70;
            } else if (typeof preset.value === 'number') {
              isCurrent = Object.values(tintValues).every(v => v === preset.value);
            }

            return (
              <button
                key={preset.label}
                onClick={() => onApplyPreset(preset.value)}
                className={`group px-3 py-2.5 rounded-xl border text-left cursor-pointer transition-all duration-300 relative overflow-hidden ${
                  isCurrent
                    ? 'bg-blue-600/10 border-blue-500/80 text-white shadow-md shadow-blue-500/5'
                    : 'bg-zinc-900/60 border-zinc-800/80 text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/40 hover:border-zinc-700'
                }`}
                title={preset.desc}
              >
                <div className="text-xs font-sans font-semibold tracking-wide flex items-center justify-between">
                  {preset.label}
                  {isCurrent && <Check className="w-3 h-3 text-blue-400" />}
                </div>
                <div className="text-[10px] font-mono text-zinc-500 group-hover:text-zinc-400 truncate mt-0.5">
                  {preset.desc}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* INDIVIDUAL SLIDERS PANEL */}
      <div className="border-t border-zinc-900 pt-5 flex flex-col gap-5">
        <div className="flex items-center gap-1.5">
          <Sliders className="w-4 h-4 text-indigo-400" />
          <span className="text-xs font-mono uppercase tracking-wider text-zinc-400">Custom Sliders (Visible Light Transmission)</span>
        </div>

        <div className="flex flex-col gap-4">
          {sliders.map((slider) => {
            const currentVal = tintValues[slider.key];
            const meta = getVltQuality(currentVal);

            return (
              <div
                key={slider.key}
                className="p-3.5 rounded-xl bg-zinc-900/35 border border-zinc-900/80 hover:border-zinc-800/80 transition-colors flex flex-col gap-2.5"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="text-xs font-sans font-medium text-zinc-200">{slider.label}</h4>
                    <p className="text-[10px] font-sans text-zinc-500 mt-0.5">{slider.desc}</p>
                  </div>
                  
                  {/* Digital readouts */}
                  <div className="flex flex-col items-end">
                    <span className="text-sm font-mono font-semibold text-white">{currentVal}% VLT</span>
                    <span className={`text-[9px] font-mono tracking-wider uppercase ${meta.color} mt-0.5`}>
                      {currentVal === 100 ? 'Factory' : `${currentVal}% Tint`}
                    </span>
                  </div>
                </div>

                {/* Slider Input with Dynamic Background color */}
                <div className="relative flex items-center w-full">
                  <input
                    type="range"
                    min="5"
                    max="100"
                    step="5"
                    value={currentVal}
                    onChange={(e) => onTintValueChange(slider.key, Number(e.target.value))}
                    className="w-full h-1.5 bg-zinc-850 rounded-lg appearance-none cursor-pointer accent-blue-500 outline-hidden"
                    aria-label={slider.label}
                  />
                </div>

                {/* Classification info badge */}
                <div className={`mt-1.5 px-2.5 py-1 rounded-lg border text-[10px] font-mono flex items-center gap-1.5 ${meta.bg}`}>
                  {currentVal <= 20 ? (
                    <Moon className="w-3 h-3 text-indigo-400" />
                  ) : currentVal >= 70 ? (
                    <Sun className="w-3 h-3 text-emerald-400 animate-spin-slow" />
                  ) : (
                    <Flame className="w-3 h-3 text-blue-400" />
                  )}
                  <span className={meta.color}>{meta.label}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Safety Alert Warning */}
      <div className="p-3 rounded-xl bg-amber-950/20 border border-amber-900/30 text-[11px] font-sans text-amber-300/90 flex gap-2.5 items-start">
        <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
        <div>
          <span className="font-semibold">Local Compliance Note:</span> Window tint legal limits vary widely by state and country. Front side windows are commonly limited to 35%+ or 50%+ VLT, while front windshield tint is often prohibited except for thin visor strips. Verify local motor vehicle safety guidelines.
        </div>
      </div>
    </div>
  );
}
