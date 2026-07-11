import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Layers, Sparkles, Image as ImageIcon, Check, Sliders, HelpCircle } from 'lucide-react';
import { CarColor, TintValues, ViewType } from '../types';
import { SideViewSvg, FrontViewSvg, RearViewSvg, AiGlassOverlay } from './VehicleSvgs';

interface VehiclePreviewProps {
  tintValues: TintValues;
  selectedColor: CarColor | null;
  activeView: ViewType;
  onViewChange: (view: ViewType) => void;
  carType?: 'sedan' | 'suv' | 'truck' | 'coupe' | 'ev';
}

const aiImages: Record<'sedan' | 'suv' | 'truck' | 'coupe' | 'ev', string> = {
  sedan: '/src/assets/images/luxury_sedan_side_1783616279300.jpg',
  suv: '/src/assets/images/luxury_suv_side_1783616294157.jpg',
  truck: '/src/assets/images/luxury_truck_side_1783616306407.jpg',
  coupe: '/src/assets/images/luxury_coupe_side_1783616319087.jpg',
  ev: '/src/assets/images/luxury_ev_side_1783616334733.jpg',
};

export default function VehiclePreview({
  tintValues,
  selectedColor,
  activeView,
  onViewChange,
  carType = 'sedan'
}: VehiclePreviewProps) {
  const [hoveredWindow, setHoveredWindow] = useState<string | null>(null);
  const [renderMode, setRenderMode] = useState<'vector' | 'ai'>('vector');

  const bodyColor = selectedColor?.hex || '#64748b';

  // Opacity conversion formula
  const getTintOpacity = (vlt: number) => {
    return 0.12 + 0.83 * (1 - vlt / 100);
  };

  const getVltLabel = (vlt: number) => {
    if (vlt === 100) return '100% (Clear)';
    if (vlt <= 5) return '5% (Limo)';
    return `${vlt}%`;
  };

  // Toggle helper
  const handleRenderModeChange = (mode: 'vector' | 'ai') => {
    setRenderMode(mode);
    if (mode === 'ai' && activeView !== 'side') {
      onViewChange('side'); // AI is side view
    }
  };

  return (
    <div className="w-full bg-zinc-950/40 border border-zinc-800/60 rounded-2xl p-6 backdrop-blur-md shadow-xl flex flex-col gap-6">
      
      {/* Visualizer header & control cluster */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-zinc-900 pb-4">
        <div className="flex items-center gap-2">
          <Layers className="w-5 h-5 text-blue-500" />
          <h2 className="text-sm font-sans font-semibold text-white tracking-wider uppercase">Stage Visualizer</h2>
        </div>

        {/* View Selection Toggle */}
        <div className="flex bg-zinc-900/80 p-1 rounded-xl border border-zinc-800 w-full sm:w-auto overflow-x-auto">
          {(['side', 'front', 'rear'] as ViewType[]).map((view) => {
            const isDisabled = renderMode === 'ai' && view !== 'side';
            return (
              <button
                key={view}
                disabled={isDisabled}
                onClick={() => onViewChange(view)}
                className={`flex-1 sm:flex-none px-3.5 py-1.5 rounded-lg text-[10px] font-mono uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                  activeView === view && renderMode !== 'ai'
                    ? 'bg-blue-600 text-white shadow-md'
                    : isDisabled
                    ? 'text-zinc-600 cursor-not-allowed opacity-40'
                    : 'text-zinc-400 hover:text-white'
                }`}
                title={isDisabled ? 'Switch to Vector Blueprint to view front/rear' : ''}
              >
                {view}
              </button>
            );
          })}
        </div>
      </div>

      {/* Visualizer Mode Selection Tabs */}
      <div className="grid grid-cols-2 bg-zinc-900/60 p-1 rounded-xl border border-zinc-900">
        <button
          onClick={() => handleRenderModeChange('vector')}
          className={`flex items-center justify-center gap-2 py-2 rounded-lg text-xs font-medium cursor-pointer transition-all ${
            renderMode === 'vector'
              ? 'bg-zinc-800 text-white border border-zinc-700/50 shadow-sm'
              : 'text-zinc-400 hover:text-white'
          }`}
        >
          <Sliders className="w-3.5 h-3.5 text-blue-400" />
          <span>Vector Blueprint</span>
        </button>

        <button
          onClick={() => handleRenderModeChange('ai')}
          className={`flex items-center justify-center gap-2 py-2 rounded-lg text-xs font-medium cursor-pointer transition-all ${
            renderMode === 'ai'
              ? 'bg-gradient-to-r from-indigo-950/40 to-purple-950/40 text-indigo-200 border border-indigo-500/30 shadow-md shadow-indigo-500/5'
              : 'text-zinc-400 hover:text-white'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5 text-indigo-400 animate-pulse" />
          <span className="flex items-center gap-1.5">
            AI Car Render
            <span className="text-[9px] px-1 bg-indigo-500/20 text-indigo-300 rounded border border-indigo-500/20 font-mono">BETA</span>
          </span>
        </button>
      </div>

      {/* SVG / Image Preview Stage */}
      <div className="relative w-full aspect-video min-h-[280px] md:min-h-[380px] bg-linear-to-b from-zinc-950 via-zinc-900/40 to-zinc-950 rounded-2xl border border-zinc-900 overflow-hidden flex items-center justify-center">
        {/* Grid Overlay (Vector only) */}
        {renderMode === 'vector' && (
          <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:24px_24px] opacity-15 pointer-events-none z-0" />
        )}
        <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-linear-to-t from-blue-500/5 to-transparent pointer-events-none z-0" />

        {/* Floating active stats badge */}
        <div className="absolute top-4 left-4 bg-zinc-950/95 border border-zinc-800/80 rounded-xl p-3.5 backdrop-blur-md flex flex-col gap-1.5 z-20 shadow-lg">
          <div className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest flex items-center gap-1">
            <Check className="w-3 h-3 text-blue-500" />
            <span>Specifications</span>
          </div>
          <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-[11px] font-mono">
            <span className="text-zinc-400">Class:</span>
            <span className="text-white text-right font-semibold capitalize">{carType}</span>
            <span className="text-zinc-400">Windshield:</span>
            <span className="text-blue-400 text-right font-medium">{getVltLabel(tintValues.windshield)}</span>
            <span className="text-zinc-400">Front Driver:</span>
            <span className="text-blue-400 text-right font-medium">{getVltLabel(tintValues.frontDriver)}</span>
            <span className="text-zinc-400">Rear Side:</span>
            <span className="text-blue-400 text-right font-medium">{getVltLabel(tintValues.rearDriver)}</span>
            <span className="text-zinc-400">Rear Glass:</span>
            <span className="text-blue-400 text-right font-medium">{getVltLabel(tintValues.rearWindshield)}</span>
          </div>
        </div>

        {/* Hover window detector popup */}
        {hoveredWindow && (
          <div className="absolute bottom-4 left-4 bg-zinc-950/90 border border-zinc-800/80 rounded-lg px-3 py-1.5 backdrop-blur-md z-20 text-xs font-mono text-zinc-300">
            Selected: <span className="text-blue-400 font-semibold">{hoveredWindow}</span>
          </div>
        )}

        <AnimatePresence mode="wait">
          {renderMode === 'vector' ? (
            <motion.div
              key="vector-stage"
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.03 }}
              transition={{ duration: 0.4 }}
              className="w-full max-w-[530px] relative z-10 p-4 drop-shadow-[0_20px_35px_rgba(0,0,0,0.85)]"
            >
              {activeView === 'side' && (
                <SideViewSvg
                  bodyColor={bodyColor}
                  tintValues={tintValues}
                  getTintOpacity={getTintOpacity}
                  setHoveredWindow={setHoveredWindow}
                  carType={carType}
                />
              )}

              {activeView === 'front' && (
                <FrontViewSvg
                  bodyColor={bodyColor}
                  tintValues={tintValues}
                  getTintOpacity={getTintOpacity}
                  setHoveredWindow={setHoveredWindow}
                  carType={carType}
                />
              )}

              {activeView === 'rear' && (
                <RearViewSvg
                  bodyColor={bodyColor}
                  tintValues={tintValues}
                  getTintOpacity={getTintOpacity}
                  setHoveredWindow={setHoveredWindow}
                  carType={carType}
                />
              )}
            </motion.div>
          ) : (
            <motion.div
              key="ai-stage"
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.03 }}
              transition={{ duration: 0.4 }}
              className="relative w-full h-full flex items-center justify-center z-10"
            >
              {/* Photorealistic AI Render Base */}
              <div className="relative w-full h-full max-h-[380px] overflow-hidden flex items-center justify-center">
                <img
                  src={aiImages[carType]}
                  alt={`AI photorealistic render of luxury ${carType}`}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover rounded-xl"
                />

                {/* Body Metallic Color Multiplier Layer */}
                {/* We overlay a high-end blending layer over the car body shell to simulate visual color updates */}
                <div
                  className="absolute inset-0 pointer-events-none opacity-[0.25] mix-blend-color transition-all duration-300"
                  style={{ backgroundColor: bodyColor }}
                />

                {/* Interactive glass overlay sheet */}
                {/* Draws exact VLT glass sheets on top of the photorealistic car glass profiles! */}
                <AiGlassOverlay
                  tintValues={tintValues}
                  getTintOpacity={getTintOpacity}
                  setHoveredWindow={setHoveredWindow}
                  carType={carType}
                />

                {/* Dynamic specular glare spotlight */}
                <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-transparent pointer-events-none mix-blend-overlay z-15" />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bottom indicator badge */}
        <div className="absolute bottom-3 right-3 text-[9px] font-mono text-zinc-500 bg-zinc-950/80 px-2 py-1 rounded-md border border-zinc-900 flex items-center gap-1.5 select-none z-10">
          <HelpCircle className="w-3 h-3 text-zinc-500" />
          <span>
            {renderMode === 'vector' ? 'Interactive SVG Layers' : 'Dynamic AI Glass Overlays'}
          </span>
        </div>
      </div>
    </div>
  );
}
