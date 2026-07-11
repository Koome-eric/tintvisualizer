"use client";

import { motion } from "framer-motion";
import { StepShell } from "./StepShell";
import { Button } from "../ui/Button";
import { useFunnelStore } from "@/lib/funnelStore";

const badges = ["Ceramic Film Certified", "Lifetime Warranty", "Licensed Installers"];

export function StepWelcome() {
  const next = useFunnelStore((s) => s.next);

  return (
    <StepShell wide>
      <div className="min-h-[92vh] flex flex-col items-center justify-center text-center">
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="digital-readout text-xs tracking-[0.3em] text-volt uppercase mb-6"
        >
          Live 3D Preview · Instant Quote
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="font-display font-bold text-5xl md:text-7xl leading-[1.05] max-w-4xl"
        >
          See your vehicle,{" "}
          <span className="bg-gradient-to-r from-white via-chrome to-volt bg-clip-text text-transparent">
            tinted
          </span>
          , before you buy.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.6 }}
          className="mt-6 text-mist text-lg max-w-xl"
        >
          Answer a few questions and instantly preview your exact vehicle with your
          preferred tint setup — rendered live, in 3D.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="mt-10"
        >
          <Button onClick={next} className="text-base px-10 py-4">
            Start My Preview
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.6 }}
          className="mt-14 flex flex-wrap items-center justify-center gap-3"
        >
          {badges.map((b) => (
            <span
              key={b}
              className="glass-panel rounded-full px-4 py-1.5 text-xs text-chrome/90"
            >
              {b}
            </span>
          ))}
        </motion.div>
      </div>
    </StepShell>
  );
}
