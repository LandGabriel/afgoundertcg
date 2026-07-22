"use client";

import React from 'react';
import Link from 'next/link';

export default function Sets() {
  const eras = [
    {
      name: "Série Escarlate e Violeta (2023–2025)",
      sets: [
        { name: "Escarlate e Violeta", code: "sv1" },
        { name: "Evoluções em Paldea", code: "sv2" },
        { name: "Obsidiana em Chamas", code: "sv3" },
        { name: "151 (expansão especial)", code: "151" },
        { name: "Fenda Paradoxal", code: "sv4" },
        { name: "Destinos de Paldea (expansão especial)", code: "sv4.5" },
        { name: "Forças Temporais", code: "sv5" },
        { name: "Máscaras do Crepúsculo", code: "sv6" },
        { name: "Fábulas Nebulosas (expansão especial)", code: "sv6.5" },
        { name: "Coroa Estelar", code: "sv7" },
        { name: "Fagulhas Impetuosas", code: "sv8" },
        { name: "Evoluções Prismáticas (expansão especial)", code: "sv8.5" },
        { name: "Amigos de Jornada", code: "sv9" },
        { name: "Rivais Predestinados", code: "sv10" }
      ]
    },
    {
      name: "Série Espada e Escudo (2020–2023)",
      sets: [
        { name: "Espada e Escudo", code: "swsh1" },
        { name: "Rixa Rebelde", code: "swsh2" },
        { name: "Escuridão Incandescente", code: "swsh3" },
        { name: "Caminho do Campeão (expansão especial)", code: "swsh3.5" },
        { name: "Voltagem Vívida", code: "swsh4" },
        { name: "Destinos Brilhantes (expansão especial)", code: "swsh4.5" },
        { name: "Estilos de Batalha", code: "swsh5" },
        { name: "Reinado Arrepiante", code: "swsh6" },
        { name: "Céus em Evolução", code: "swsh7" },
        { name: "Golpe Fusão", code: "swsh8" },
        { name: "Astros Cintilantes", code: "swsh9" },
        { name: "Estrelas Radiantes", code: "swsh10" },
        { name: "Pokémon GO (expansão especial)", code: "pgo" },
        { name: "Origem Perdida", code: "swsh11" },
        { name: "Tempestade Prateada", code: "swsh12" },
        { name: "Realeza Absoluta", code: "swsh12.5" }
      ]
    },
    {
      name: "Série Mega Evolução (2025–2026)",
      sets: [
        { name: "Mega Evolução", code: "mega1" },
        { name: "Mega Evolução: Fogo Fantasmagórico", code: "mega2" },
        { name: "Mega Evolução: Heróis Ascendentes", code: "mega3" },
        { name: "Mega Evolução: Equilíbrio Perfeito", code: "mega4" },
        { name: "Mega Evolução: Caos Ascendente", code: "mega5" },
        { name: "Mega Evolução: Escuridão Absoluta", code: "mega6" }
      ]
    },
    {
      name: "Coleções Especiais",
      sets: [
        { name: "Coleção Especial de 30 Anos", code: "anniv30" }
      ]
    }
  ];

  return (
    <main className="min-h-screen bg-[#0C0A08] text-[#EDE3CE]">
      <div className="pt-48 pb-24 max-w-7xl mx-auto px-6 sm:px-10">
        
        {/* Cabeçalho */}
        <header className="mb-16 text-center space-y-3">
          <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#C6A15B]">AG FOUNDER TCG · INDEX</span>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-wider text-[#EDE3CE]" style={{ fontFamily: 'Cinzel, serif' }}>
            NAVEGAR POR COLEÇÕES
          </h1>
          <p className="text-sm sm:text-base text-[#9C9486] max-w-xl mx-auto leading-relaxed">
            Selecione uma expansão oficial para filtrar o acervo por série e era.
          </p>
        </header>

        {/* Listagem por Séries */}
        {eras.map((era) => (
          <div key={era.name} className="mb-16">
            <h2 className="text-xl font-bold text-[#C6A15B] mb-6 border-b border-[#2E2820] pb-3 tracking-wider flex items-center gap-3" style={{ fontFamily: 'Cinzel, serif' }}>
              <span className="w-2 h-2 bg-[#C6A15B] rotate-45"></span>
              {era.name}
            </h2>
            
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {era.sets.map((set) => (
                <Link 
                  key={set.code} 
                  href={`/cards?set=${set.code}`} 
                  className="bg-[#171310] border border-[#2E2820] p-5 rounded-xl shadow-lg hover:border-[#8A6B34] hover:-translate-y-1 transition-all duration-300 text-center flex flex-col justify-between group relative"
                >
                  <div className="absolute top-2 left-2 w-1.5 h-1.5 border-t border-l border-[#8A6B34]"></div>
                  <div className="absolute bottom-2 right-2 w-1.5 h-1.5 border-b border-r border-[#8A6B34]"></div>

                  <div className="w-12 h-12 mx-auto bg-[#0C0A08] rounded-lg mb-3 flex items-center justify-center font-bold text-[#C6A15B] text-[9px] border border-[#2E2820] shadow-inner font-mono">
                    TCG
                  </div>
                  <p className="text-xs font-bold text-[#EDE3CE] group-hover:text-[#C6A15B] transition-colors line-clamp-2 leading-snug" style={{ fontFamily: 'Cinzel, serif' }}>
                    {set.name}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        ))}

      </div>
    </main>
  );
}