"use client";

import React from 'react';

export default function Avaliacoes() {
  const depoimentos = [
    {
      id: 1,
      nome: "Juliana Aparecida Ramos",
      data: "13 jul. 2026",
      comentario: "Chegou tudo certinho, a qualidade é incrível. As cartas vieram super bem embaladas!",
      nota: 5
    },
    {
      id: 2,
      nome: "Marcos Vinicius",
      data: "10 jul. 2026",
      comentario: "Primeira vez comprando na AG Founder TCG e me surpreendeu. O cuidado com a embalagem é outro nível.",
      nota: 5
    },
    {
      id: 3,
      nome: "Ricardo Silva",
      data: "05 jul. 2026",
      comentario: "Cartas impecáveis e envio rápido. Recomendo muito para quem é chato com condição de carta!",
      nota: 5
    },
    {
      id: 4,
      nome: "Felipe G. Santos",
      data: "29 jun. 2026",
      comentario: "Melhor suporte para importação direta do Japão. Minha booster box de Shiny Treasure veio perfeita.",
      nota: 5
    },
    {
      id: 5,
      nome: "Mariana Costa",
      data: "18 jun. 2026",
      comentario: "Excelente atendimento! Acumulei minhas cartas por 20 dias e economizei muito no frete único. Sensacional!",
      nota: 5
    }
  ];

  const Star = () => (
    <svg className="w-4 h-4 text-[#C6A15B] fill-current" viewBox="0 0 20 20">
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  );

  return (
    <main className="min-h-screen bg-[#0C0A08] text-[#EDE3CE]">
      <div className="pt-48 pb-24 max-w-7xl mx-auto px-6 sm:px-10">
        
        {/* Cabeçalho */}
        <header className="mb-16 text-center space-y-3">
          <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#C6A15B]">AG FOUNDER TCG · PROVA SOCIAL</span>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-wider text-[#EDE3CE]" style={{ fontFamily: 'Cinzel, serif' }}>
            O QUE NOSSOS COLECIONADORES DIZEM
          </h1>
          <p className="text-sm sm:text-base text-[#9C9486] max-w-xl mx-auto leading-relaxed">
            Experiências reais de quem já recebeu suas cartas e coleções com nossa curadoria.
          </p>
        </header>

        {/* Grid de Depoimentos */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {depoimentos.map((dep) => (
            <div key={dep.id} className="bg-[#171310] border border-[#2E2820] p-8 rounded-xl shadow-xl relative flex flex-col justify-between hover:border-[#8A6B34] transition-all duration-300">
              <div className="absolute top-2 left-2 w-2 h-2 border-t border-l border-[#8A6B34]"></div>
              <div className="absolute bottom-2 right-2 w-2 h-2 border-b border-r border-[#8A6B34]"></div>

              <div className="space-y-4">
                <div className="flex gap-1">
                  {[...Array(dep.nota)].map((_, i) => <Star key={i} />)}
                </div>
                <p className="text-[#9C9486] text-sm leading-relaxed">&ldquo;{dep.comentario}&rdquo;</p>
              </div>
              
              <div className="flex items-center gap-3.5 border-t border-[#2E2820] pt-4 mt-6">
                <div className="w-10 h-10 rounded-full bg-[#0C0A08] border border-[#8A6B34] flex items-center justify-center font-bold text-[#C6A15B] text-xs shadow-md select-none" style={{ fontFamily: 'Cinzel, serif' }}>
                  {dep.nome.charAt(0)}
                </div>
                <div>
                  <p className="text-xs font-bold text-[#EDE3CE] tracking-wider" style={{ fontFamily: 'Cinzel, serif' }}>{dep.nome}</p>
                  <p className="text-[10px] text-[#9C9486] font-mono">{dep.data}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Card Convidativo de Feedback */}
        <div className="bg-[#171310] border border-[#2E2820] p-10 rounded-xl text-center shadow-2xl max-w-3xl mx-auto space-y-6 relative">
          <div className="absolute top-2 left-2 w-2 h-2 border-t border-l border-[#8A6B34]"></div>
          <div className="absolute bottom-2 right-2 w-2 h-2 border-b border-r border-[#8A6B34]"></div>

          <div className="space-y-2">
            <h2 className="text-2xl font-bold text-[#EDE3CE] tracking-wider" style={{ fontFamily: 'Cinzel, serif' }}>Já realizou uma compra conosco?</h2>
            <p className="text-[#9C9486] max-w-md mx-auto text-sm leading-relaxed">Compartilhe sua experiência no nosso grupo oficial do WhatsApp e faça parte do mural de colecionadores.</p>
          </div>

          <a 
            href="https://chat.whatsapp.com/BMj9MaprUD32iQFg6QJ7uy" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-block bg-[#C6A15B] hover:bg-[#E6C67C] text-[#0C0A08] font-bold px-8 py-3.5 rounded-lg text-xs uppercase tracking-[0.2em] transition-all shadow-md cursor-pointer"
          >
            Enviar Depoimento no Grupo
          </a>
        </div>

      </div>
    </main>
  );
}