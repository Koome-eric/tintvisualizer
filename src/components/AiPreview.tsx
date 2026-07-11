import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Brain, Cpu, X, Zap, Lock, Eye, AlertCircle } from 'lucide-react';

export default function AiPreview() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="w-full relative overflow-hidden bg-linear-to-br from-indigo-950/20 via-zinc-950/60 to-purple-950/20 border border-indigo-500/20 rounded-2xl p-6 shadow-xl backdrop-blur-md">
      {/* Background ambient neon glow */}
      <div className="absolute top-0 right-0 w-[200px] h-[200px] bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Content wrapper */}
      <div className="relative z-10 flex flex-col md:flex-row gap-6 justify-between items-start md:items-center">
        <div className="flex flex-col gap-2 max-w-xl">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-indigo-900/40 border border-indigo-500/30 w-fit">
            <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
            <span className="text-[10px] font-mono tracking-widest text-indigo-300 uppercase">
              Next-Gen Feature
            </span>
          </div>

          <h2 className="text-xl font-sans font-bold text-white tracking-tight">
            AI Photorealistic Preview
          </h2>

          <p className="text-zinc-400 text-xs font-sans font-light leading-relaxed">
            Generate stunning ultra-HD photorealistic renders of your vehicle with custom tinted windows parked inside clean showrooms, dark city alleys, or coastal highways. Our upcoming neural rendering diffusion pipeline translates vector configurations directly into HDR scenes.
          </p>
        </div>

        {/* Generate button */}
        <button
          onClick={() => setIsOpen(true)}
          className="w-full md:w-auto relative group overflow-hidden px-6 py-3.5 rounded-xl bg-linear-to-r from-indigo-600 to-blue-600 text-white font-medium text-xs transition-all duration-300 hover:scale-[1.02] shadow-lg shadow-indigo-500/20 active:scale-98 flex items-center justify-center gap-2 cursor-pointer self-stretch md:self-center shrink-0"
        >
          <Brain className="w-4 h-4 text-indigo-200" />
          <span>Generate AI Preview</span>
        </button>
      </div>

      {/* PREMIUM AI MODAL OVERLAY */}
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Modal backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="absolute inset-0 bg-black/85 backdrop-blur-md"
            />

            {/* Modal Body Container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 350 }}
              className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950 p-6 shadow-2xl z-10"
            >
              {/* Top accent glow line */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-linear-to-r from-indigo-500 via-blue-500 to-purple-500" />

              {/* Close button */}
              <button
                onClick={() => setIsOpen(false)}
                className="absolute top-4 right-4 p-1 rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white hover:bg-zinc-800 transition-all cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Icon and Title block */}
              <div className="flex items-center gap-3 mb-5 mt-2">
                <div className="w-10 h-10 rounded-xl bg-indigo-600/10 border border-indigo-500/20 flex items-center justify-center">
                  <Cpu className="w-5 h-5 text-indigo-400" />
                </div>
                <div>
                  <h3 className="text-base font-sans font-bold text-white">AI Production Pipeline</h3>
                  <p className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">Prototype Feature Preview</p>
                </div>
              </div>

              {/* Core Content */}
              <div className="flex flex-col gap-4">
                <p className="text-zinc-300 text-xs font-sans leading-relaxed">
                  The **AI Photorealistic Previewer** utilizes a custom-trained **Stable Diffusion XL (SDXL)** or **Imagen 3** ControlNet adapter model combined with neural rendering.
                </p>

                <div className="p-4 rounded-xl bg-zinc-900/60 border border-zinc-800/80 flex gap-3 items-start">
                  <Lock className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs font-semibold text-white">Connected in Production</h4>
                    <p className="text-zinc-400 text-[11px] font-sans mt-0.5 leading-relaxed">
                      This API endpoint will be fully authenticated and operational in the live production build. When triggered, it maps your selected vehicle's body paint color and precise glass tint VLT vectors onto photorealistic render maps.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2.5 mt-2 text-center text-xs font-mono">
                  <div className="p-3 bg-zinc-900/30 border border-zinc-900 rounded-xl flex flex-col gap-1 items-center">
                    <Zap className="w-4 h-4 text-amber-400 mb-1" />
                    <span className="text-[10px] text-zinc-500">Render Speed</span>
                    <span className="text-zinc-200 font-semibold">&lt; 3.5 Seconds</span>
                  </div>
                  <div className="p-3 bg-zinc-900/30 border border-zinc-900 rounded-xl flex flex-col gap-1 items-center">
                    <Eye className="w-4 h-4 text-blue-400 mb-1" />
                    <span className="text-[10px] text-zinc-500">Output Quality</span>
                    <span className="text-zinc-200 font-semibold">4K Ultra-HD HDR</span>
                  </div>
                </div>

                {/* Footer disclaimer */}
                <div className="text-[10px] font-sans text-zinc-500 mt-2 text-center border-t border-zinc-900 pt-4">
                  *AI Studio prototype showcase only. No external credits are deducted.
                </div>
              </div>

              {/* Action buttons */}
              <div className="flex gap-3 mt-6">
                <button
                  onClick={() => setIsOpen(false)}
                  className="flex-1 px-4 py-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-850 border border-zinc-800 text-xs font-sans font-medium text-zinc-300 hover:text-white transition-colors cursor-pointer"
                >
                  Understood
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
