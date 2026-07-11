import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { MoveLeft, MoveRight, Sliders, HelpCircle } from 'lucide-react';
import { CarColor, TintValues } from '../types';
import { SideViewSvg } from './VehicleSvgs';

interface BeforeAfterSliderProps {
  tintValues: TintValues;
  selectedColor: CarColor | null;
  carType?: 'sedan' | 'suv' | 'truck' | 'coupe' | 'ev';
}

export default function BeforeAfterSlider({
  tintValues,
  selectedColor,
  carType = 'sedan'
}: BeforeAfterSliderProps) {
  const [sliderPosition, setSliderPosition] = useState(50); // 0 to 100 %
  const containerRef = useRef<HTMLDivElement>(null);

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSliderPosition(Number(e.target.value));
  };

  const bodyColor = selectedColor?.hex || '#64748b';

  // Compute opacity for tinted glass
  const getTintOpacity = (vlt: number) => {
    return 0.12 + 0.83 * (1 - vlt / 100);
  };

  const factoryClearTints: TintValues = {
    windshield: 100,
    frontDriver: 100,
    frontPassenger: 100,
    rearDriver: 100,
    rearPassenger: 100,
    rearWindshield: 100,
    sunroof: 100
  };

  return (
    <div className="w-full bg-zinc-950/40 border border-zinc-800/60 rounded-2xl p-6 backdrop-blur-md shadow-xl flex flex-col gap-6">
      <div className="flex justify-between items-center border-b border-zinc-900 pb-4">
        <div className="flex items-center gap-2">
          <Sliders className="w-5 h-5 text-indigo-400" />
          <h2 className="text-sm font-sans font-semibold text-white tracking-wider uppercase">Interactive Split Slider</h2>
        </div>
        <div className="text-[10px] font-mono text-zinc-400 bg-zinc-900 px-2.5 py-1 rounded-md border border-zinc-800">
          Slide to Compare
        </div>
      </div>

      <p className="text-zinc-400 text-xs font-sans font-light -mt-2 leading-relaxed">
        Compare your customized glass specs (Right) with the standard factory clear glass (Left). Drag the center bar to sweep details.
      </p>

      {/* Comparison Stage */}
      <div
        ref={containerRef}
        className="relative w-full aspect-video min-h-[250px] md:min-h-[340px] bg-linear-to-b from-zinc-950 via-zinc-900/20 to-zinc-950 rounded-2xl border border-zinc-900 overflow-hidden select-none flex items-center justify-center p-6"
      >
        {/* Ambient Lights */}
        <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:24px_24px] opacity-10 pointer-events-none" />

        {/* Labels */}
        <div className="absolute top-4 left-4 bg-black/85 backdrop-blur-md border border-zinc-800/80 px-2.5 py-1 rounded-lg text-[9px] font-mono font-semibold text-zinc-400 tracking-wider uppercase z-20 pointer-events-none">
          Factory Clear
        </div>
        <div className="absolute top-4 right-4 bg-indigo-600/90 backdrop-blur-md border border-indigo-500/30 px-2.5 py-1 rounded-lg text-[9px] font-mono font-semibold text-white tracking-wider uppercase z-20 pointer-events-none">
          Custom Tinted
        </div>

        {/* ========================================== */}
        {/* UNDER LAYER: FACTORY VEHICLE (VLT = 100%)  */}
        {/* ========================================== */}
        <div className="absolute inset-0 flex items-center justify-center p-6">
          <div className="w-full max-w-[480px] drop-shadow-[0_15px_25px_rgba(0,0,0,0.65)]">
            <SideViewSvg
              bodyColor={bodyColor}
              tintValues={factoryClearTints}
              getTintOpacity={getTintOpacity}
              carType={carType}
            />
          </div>
        </div>

        {/* ========================================================================= */}
        {/* OVER LAYER: CUSTOM TINTED VEHICLE (Clipped to right side of sliderPosition) */}
        {/* ========================================================================= */}
        <div
          className="absolute inset-0 flex items-center justify-center p-6 z-10 transition-all duration-75"
          style={{
            clipPath: `polygon(${sliderPosition}% 0%, 100% 0%, 100% 100%, ${sliderPosition}% 100%)`
          }}
        >
          <div className="w-full max-w-[480px] drop-shadow-[0_15px_25px_rgba(0,0,0,0.65)]">
            <SideViewSvg
              bodyColor={bodyColor}
              tintValues={tintValues}
              getTintOpacity={getTintOpacity}
              carType={carType}
            />
          </div>
        </div>

        {/* ======================================================== */}
        {/* SLIDER DIVIDER LINE & DRAG HANDLE                        */}
        {/* ======================================================== */}
        <div
          className="absolute top-0 bottom-0 w-[2px] bg-white z-20 pointer-events-none shadow-[0_0_15px_rgba(59,130,246,0.6)]"
          style={{ left: `${sliderPosition}%` }}
        >
          {/* Circular grab handle with double arrows */}
          <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8.5 h-8.5 rounded-full bg-indigo-600 border-2 border-white flex items-center justify-center shadow-lg">
            <div className="flex gap-0.5 text-white items-center">
              <MoveLeft className="w-3 h-3 stroke-[2.5]" />
              <MoveRight className="w-3 h-3 stroke-[2.5]" />
            </div>
          </div>
        </div>

        {/* Invisible range overlay input which captures all events natively! */}
        <input
          type="range"
          min="0"
          max="100"
          value={sliderPosition}
          onChange={handleSliderChange}
          className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-30"
          aria-label="Comparison slider"
        />
      </div>

      {/* Helper legend */}
      <div className="flex justify-between items-center text-[10px] font-mono text-zinc-500 bg-zinc-900/40 p-2.5 rounded-xl border border-zinc-900">
        <span className="flex items-center gap-1.5">
          <HelpCircle className="w-3.5 h-3.5 text-zinc-600" />
          Swipe / drag horizontally to reveal tinted layers.
        </span>
        <span className="hidden sm:inline font-semibold text-zinc-400">
          Split: {sliderPosition}%
        </span>
      </div>
    </div>
  );
}
