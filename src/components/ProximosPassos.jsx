"use client";

import { motion } from "framer-motion";

export default function ProximosPassos({ passos }) {
  return (
    <div className="bg-card rounded-card shadow-card border border-white/5 p-8 text-textPrimary flex flex-col gap-6">
      <div className="flex flex-col">
        <div className="text-textSecondary text-xs uppercase tracking-wider">
          Próximos passos de mídia
        </div>
        <div className="text-3xl md:text-4xl font-semibold text-white flex flex-wrap items-baseline gap-2">
          Agenda & compensações
        </div>
      </div>

      <div className="space-y-4">
        {passos.map((p, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="bg-bg/60 rounded-xl border border-white/5 p-4 flex flex-col md:flex-row md:items-start md:justify-between gap-2"
          >
            <div className="flex-1">
              <div className="text-white font-medium text-lg">
                {p.canal} · {p.programa}
              </div>
              <div className="text-textSecondary text-sm leading-relaxed">
                {p.quando}
              </div>
            </div>
            <div className="text-textSecondary text-sm md:text-right leading-relaxed max-w-md">
              {p.nota}
            </div>
          </motion.div>
        ))}
      </div>

      <div className="text-[10px] text-textSecondary uppercase tracking-wide">
        * Itens marcados podem incluir bonificação negociada junto ao veículo.
      </div>
    </div>
  );
}
