"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

export function StepShell({ children, wide = false }: { children: ReactNode; wide?: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className={`w-full ${wide ? "max-w-6xl" : "max-w-2xl"} mx-auto px-6`}
    >
      {children}
    </motion.div>
  );
}
