import { motion } from 'framer-motion';
import { Sparkles, Eye, ShieldCheck, Cpu } from 'lucide-react';

interface HeroSectionProps {
  onStartConfigurator: () => void;
  onViewDemo: () => void;
}

export default function HeroSection({ onStartConfigurator, onViewDemo }: HeroSectionProps) {
  return (
    <div className="relative min-h-[60vh] flex flex-col justify-center items-center text-center px-4 overflow-hidden border-b border-zinc-800 bg-linear-to-b from-black via-zinc-950 to-black py-16 md:py-24">
      {/* Dynamic Background Glowing Circles */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] md:w-[600px] h-[150px] md:h-[300px] bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-1/4 w-[200px] md:w-[450px] h-[100px] md:h-[200px] bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* Decorative top badge */}
      <motion.div
        initial={{ opacity: 0, y: -15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-zinc-900/80 border border-zinc-800 backdrop-blur-md mb-6"
      >
        <Sparkles className="w-4 h-4 text-blue-400 animate-pulse" />
        <span className="text-xs font-mono font-medium tracking-wider text-zinc-300 uppercase">
          Automotive Configurator V2.6
        </span>
      </motion.div>

      {/* Headline */}
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.1 }}
        className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-sans font-bold text-white tracking-tight max-w-4xl leading-none"
      >
        Preview Window Tint On Your <span className="text-transparent bg-clip-text bg-linear-to-r from-blue-400 via-indigo-400 to-blue-500">Vehicle Instantly</span>
      </motion.h1>

      {/* Subheadline */}
      <motion.p
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="mt-6 text-zinc-400 text-base sm:text-lg md:text-xl max-w-2xl font-sans font-light leading-relaxed"
      >
        Choose your vehicle, adjust custom tint percentages, and preview photorealistic results in real time with our vector overlay simulator.
      </motion.p>

      {/* Call to Actions */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
        className="mt-10 flex flex-col sm:flex-row gap-4 items-center"
      >
        <button
          onClick={onStartConfigurator}
          className="w-full sm:w-auto relative group overflow-hidden px-8 py-4 rounded-xl bg-blue-600 text-white font-medium text-sm transition-all duration-300 hover:bg-blue-500 shadow-lg shadow-blue-500/25 active:scale-98 cursor-pointer"
        >
          {/* Neon border hover glow */}
          <span className="absolute inset-0 w-full h-full bg-linear-to-r from-blue-400 to-indigo-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <span className="relative z-10 flex items-center justify-center gap-2">
            Start Preview
            <Eye className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </span>
        </button>

        <button
          onClick={onViewDemo}
          className="w-full sm:w-auto px-8 py-4 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-300 font-medium text-sm hover:text-white hover:bg-zinc-800/80 hover:border-zinc-700 transition-all duration-300 backdrop-blur-xs active:scale-98 cursor-pointer"
        >
          View Live Demo
        </button>
      </motion.div>

      {/* Core Selling Points */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.5 }}
        className="mt-16 md:mt-24 grid grid-cols-2 md:grid-cols-3 gap-6 max-w-5xl w-full border-t border-zinc-900/50 pt-10"
      >
        <div className="flex flex-col items-center p-4 rounded-2xl bg-zinc-950/20 border border-transparent hover:border-zinc-900 transition-all">
          <Eye className="w-6 h-6 text-blue-500 mb-3" />
          <h3 className="text-zinc-200 font-medium text-sm mb-1">Precision Overlays</h3>
          <p className="text-zinc-500 text-xs text-center">Interactive SVG vector paths respond dynamically to individual VLT sliders</p>
        </div>
        <div className="flex flex-col items-center p-4 rounded-2xl bg-zinc-950/20 border border-transparent hover:border-zinc-900 transition-all">
          <ShieldCheck className="w-6 h-6 text-blue-500 mb-3" />
          <h3 className="text-zinc-200 font-medium text-sm mb-1">Legal Limits Checker</h3>
          <p className="text-zinc-500 text-xs text-center">Verify safety and visual limits compliance in real time</p>
        </div>
        <div className="hidden md:flex flex-col items-center p-4 rounded-2xl bg-zinc-950/20 border border-transparent hover:border-zinc-900 transition-all col-span-1">
          <Cpu className="w-6 h-6 text-blue-500 mb-3" />
          <h3 className="text-zinc-200 font-medium text-sm mb-1">AI-Powered Tech</h3>
          <p className="text-zinc-500 text-xs text-center">Ready for next-gen photorealistic diffusion rendering in production</p>
        </div>
      </motion.div>
    </div>
  );
}
