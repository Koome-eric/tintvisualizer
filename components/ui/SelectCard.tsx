"use client";

import { motion } from "framer-motion";

export function SelectCard({
  label,
  sublabel,
  selected,
  onClick,
  swatch,
}: {
  label: string;
  sublabel?: string;
  selected?: boolean;
  onClick: () => void;
  swatch?: string;
}) {
  return (
    <motion.button
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      className={`focus-ring glass-panel rounded-xl px-5 py-4 text-left transition-colors duration-200 ${
        selected ? "border-volt/70 shadow-volt" : "hover:border-chrome/25"
      }`}
    >
      {swatch && (
        <span
          className="block w-8 h-8 rounded-full mb-3 border border-white/10"
          style={{ background: swatch }}
        />
      )}
      <div className="font-medium text-white">{label}</div>
      {sublabel && <div className="text-xs text-mist mt-0.5">{sublabel}</div>}
    </motion.button>
  );
}
