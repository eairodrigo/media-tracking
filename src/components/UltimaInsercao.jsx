"use client";

import { motion } from "framer-motion";
import { formatNumber } from "./formatNumber";

export default function UltimaInsercao({ insercao }) {
  return (
    <div className="bg-card rounded-card shadow-card border border-white/5 p-8 text-textPrimary flex flex-col gap-6">
      <div className="flex flex-col">
        <div className="text-textSecondary text-xs uppercase tracking-wider">
          Última Inserção Confirmada
        </div>
        <div className="text-3xl md:text-4xl font-semibold text-white flex flex-wrap items-baseline gap-2">
          <span>{insercao.canal}</span>
          <span className="text-textSecondary text-lg">· {insercao.programa}</span>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="flex flex-col gap-4">
          <div className="text-xl font-medium text-accent">
            {insercao.formato}
          </div>

          <div className="text-textSecondary text-sm leading-relaxed">
            {insercao.horario} <br />
            Status:{" "}
            <span className="text-white font-medium uppercase">
              {insercao.status}
            </span>
          </div>

          <div className="bg-bg/60 rounded-xl border border-white/5 p-4">
            <div className="text-xs text-textSecondary uppercase tracking-wide">
              Alcance estimado
            </div>
            <div className="text-3xl font-semibold text-white">
              {formatNumber(insercao.alcance)} pessoas
            </div>
          </div>
        </div>

        <div className="bg-bg/40 rounded-xl border border-white/5 p-4 text-sm text-textSecondary leading-relaxed">
          <div className="text-xs text-textSecondary uppercase tracking-wide mb-2">
            Observação / Negociação
          </div>
          <div className="text-white/90 text-base leading-relaxed">
            {insercao.observacao}
          </div>
        </div>
      </div>
    </div>
  );
}
