"use client";

import { motion, AnimatePresence } from "framer-motion";

export default function FrameWrapper({ activeIndex, children }) {
  return (
    <div className="relative w-full h-full overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={activeIndex}
          initial={{ opacity: 0, y: 40, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -40, scale: 0.98 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0 flex items-center justify-center p-8"
        >
          <div className="w-full max-w-[1400px] mx-auto">
            {children[activeIndex]}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
