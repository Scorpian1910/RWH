// components/StageOverlay.tsx
'use client'

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useStage } from "../hooks/useStageManager";

export default function StageOverlay() {
  const { current } = useStage();

  return (
    <div className="pointer-events-none">
      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.45 }}
          className="absolute top-6 left-1/2 -translate-x-1/2 z-50"
        >
          <div className="bg-black/40 backdrop-blur-sm text-white rounded-xl px-5 py-3 shadow-lg max-w-2xl text-center">
            <h2 className="text-lg font-semibold">{current.title}</h2>
            <p className="text-sm opacity-90 mt-1">{current.text}</p>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
