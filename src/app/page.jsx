"use client";

import FrameWrapper from "../components/FrameWrapper";
import ImpactoTotal from "../components/ImpactoTotal";
import UltimaInsercao from "../components/UltimaInsercao";
import ProximosPassos from "../components/ProximosPassos";
import { useCarousel } from "../lib/useCarousel";

// IMPORTA OS DADOS LOCAIS
import data from "../data/data.json";

export default function Dashboard() {
  // qual tela está ativa (vai trocando automático)
  const activeIndex = useCarousel(3, 6000); // 3 telas, troca a cada 6s

  const frames = [
    <ImpactoTotal
      key="impacto"
      total={data.impacto_total}
      breakdown={data.breakdown}
    />,
    <UltimaInsercao
      key="ultima"
      insercao={data.ultima_insercao}
    />,
    <ProximosPassos
      key="passos"
      passos={data.proximos_passos}
    />
  ];

  // header fixo e rodapé fixo
  return (
    <main className="w-screen h-screen bg-bg text-textPrimary flex flex-col">
      {/* Header */}
      <header className="flex-none p-4 flex items-center justify-between border-b border-white/5">
        <div className="flex flex-col leading-tight">
          <div className="text-xs text-textSecondary uppercase tracking-wider">
            Campanha ENGIE · Painel ao vivo
          </div>
          <div className="text-white font-semibold text-lg">
            Governança de Mídia · ÁSIA
          </div>
        </div>

        <div className="text-right text-[10px] text-textSecondary leading-snug">
          Transparência em tempo real <br /> Status de entrega e compensações
        </div>
      </header>

      {/* Corpo com as telas animadas */}
      <div className="flex-1 relative">
        <FrameWrapper activeIndex={activeIndex}>
          {frames}
        </FrameWrapper>
      </div>

      {/* Footer */}
      <footer className="flex-none p-4 text-[10px] text-textSecondary text-center border-t border-white/5">
        Dados para uso executivo. Alcance estimado sujeito a variações de audiência.
      </footer>
    </main>
  );
}
