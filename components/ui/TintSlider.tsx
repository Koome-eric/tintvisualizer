"use client";

export function TintSlider({
  label,
  value,
  onChange,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
}) {
  return (
    <div>
      <div className="flex items-baseline justify-between mb-1.5">
        <span className="text-xs uppercase tracking-widest text-mist">{label}</span>
        <span className="digital-readout text-sm text-volt">{value}%</span>
      </div>
      <input
        type="range"
        min={2}
        max={100}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full h-1.5 rounded-full appearance-none bg-steel accent-[#3d7bff] cursor-pointer
          [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4
          [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white
          [&::-webkit-slider-thumb]:shadow-volt [&::-webkit-slider-thumb]:cursor-pointer"
        style={{
          background: `linear-gradient(90deg, #3d7bff ${value}%, #2a2d3a ${value}%)`,
        }}
      />
    </div>
  );
}
