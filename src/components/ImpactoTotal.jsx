"use client";

import { motion } from "framer-motion";
import { formatNumber } from "./formatNumber";

export default function ImpactoTotal({ total, breakdown }) {
  return (
    <div className="bg-card rounded-card shadow-card border border-white/5 p-8 flex flex-col gap-8 text-textPrimary">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
        <div>
          <div className="text-textSecondary text-sm uppercase tracking-wider">
            Alcance total estimado
          </div>
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="text-5xl md:text-6xl font-semibold text-accent"
          >
            {formatNumber(total)} pessoas
          </motion.div>
        </div>

        <div className="text-textSecondary text-xs md:text-sm max-w-md leading-relaxed">
          Atualizado em tempo real com base nas inserções confirmadas nas últimas 24h.
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {breakdown.map((item, i) => (
          <div
            key={i}
            className="bg-bg/60 rounded-xl border border-white/5 p-4 flex flex-col"
          >
            <div className="text-xs uppercase text-textSecondary tracking-wide">
              {item.canal}
            </div>
            <div className="text-2xl font-semibold text-textPrimary">
              {item.percent}%
            </div>
            <div className="text-[10px] text-textSecondary mt-1">
              ~{formatNumber(item.pessoas)} pessoas
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
