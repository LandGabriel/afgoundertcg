"use client";

import React from 'react';

export default function FAQ() {
  const steps = [
    {
  number: "01",
  title: "Entre no grupo oficial",
  description: "Tudo acontece no nosso grupo de estoque. Lá você acompanha em primeira mão a chegada de novas cartas e as reposições mais aguardadas.",
  items: ["Acesso prioritário a reposições", "Avisos em tempo real", "Comunidade de colecionadores"],
  links: [
    { 
      label: "Entrar no WhatsApp", 
      url: "https://chat.whatsapp.com/BMj9MaprUD32iQFg6QJ7uy", 
      color: "bg-[#25D366] hover:bg-[#20bd5a] text-white",
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.739-1.456L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.625 1.45 5.167 0 9.378-4.148 9.38-9.245.002-2.469-.957-4.79-2.701-6.536C16.16 3.072 13.84 2.115 11.372 2.115c-5.176 0-9.387 4.15-9.39 9.251-.001 1.701.503 3.364 1.458 4.825L2.44 21.65l4.207-1.496z" />
        </svg>
      )
    },
    { 
      label: "Em breve", 
      url: "https://discord.gg/seu-convite-aqui", 
      color: "bg-[#5865F2] hover:bg-[#4752C4] text-white",
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M20.317 4.37a19.791 19.791 0 00-4.885-1.515.074.074 0 00-.079.03c-.21.375-.444.864-.608 1.25a18.27 18.27 0 00-5.487 0 12.64 12.64 0 00-.617-1.25.077.077 0 00-.079-.03A19.736 19.736 0 003.677 4.37a.07.07 0 00-.032.027C.533 9.046-.32 13.58.099 18.057a.082.072 0 00.031.057 19.9 19.9 0 005.993 3.03.078.078 0 00.084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.01-.09-.024-.121a14.075 14.075 0 01-1.874-.894.077.077 0 01-.008-.128c.126-.093.252-.19.372-.287a.075.077 0 01.077-.011c3.92 1.793 8.18 1.793 12.061 0a.073.074 0 01.078.009c.12.099.246.195.373.289a.077.077 0 01-.006.127 12.299 12.299 0 01-1.873.894.077.077 0 00-.025.122c.36.698.772 1.362 1.225 1.993a.076.077 0 00.084.028 19.839 19.9 0 006.002-3.03.077.077 0 00.032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 00-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.156-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.156 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.156-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.156 2.418z" />
        </svg>
      )
    }
  ]
}
,
    {
      number: "02",
      title: "Escolha suas cartas",
      description: "Nosso estoque está no Brasil. Postamos fotos reais, detalhando raridade e condição de cada item. Sem surpresas: o que você vê é o que você recebe.",
      items: ["Estoque físico nacional", "Fotos reais e detalhadas", "Descrição precisa da condição"]
    },
    {
      number: "03",
      title: "Acumule e economize no frete",
      description: "Comprou uma carta hoje e quer esperar o restante da semana? Sem pressa. Acumule suas cartas por até 35 dias e despachamos tudo em um único frete.",
      items: ["Economia real em cada envio", "Frete calculado para sua localidade", "Envio protegido e rastreável"]
    },
    {
      number: "04",
      title: "Pagamentos flexíveis e transparentes",
      description: "Oferecemos condições sob medida para sua coleção: pague via Pix com aprovação imediata ou parcele no cartão de crédito direto pelo site ou atendimento.",
      items: ["Pix para faturamento instantâneo", "Cartão de crédito em até 12x", "Simulação clara e sem taxas ocultas"]
    }
  ];

  return (
    <main className="min-h-screen bg-[#0C0A08] text-[#EDE3CE]">
      <div className="pt-48 pb-24 max-w-5xl mx-auto px-6">
        
        {/* Cabeçalho */}
        <header className="mb-16 text-center space-y-3">
          <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#C6A15B]">AG FOUNDER TCG · GUIA DO COLECIONADOR</span>
          <h1 className="text-4xl sm:text-5xl font-bold tracking-wider text-[#EDE3CE]" style={{ fontFamily: 'Cinzel, serif' }}>
            COMO FUNCIONA
          </h1>
          <p className="text-sm sm:text-base text-[#9C9486] max-w-xl mx-auto leading-relaxed">
            Sem mistério: do aviso no grupo à carta na sua mão. Tudo transparente e direto do Brasil.
          </p>
        </header>

        {/* Lista de Passos */}
        <div className="space-y-6">
          {steps.map((step) => (
            <div key={step.number} className="bg-[#171310] border border-[#2E2820] p-8 sm:p-10 rounded-xl shadow-xl relative transition-all duration-300 hover:border-[#8A6B34]">
              {/* Moldura ornamental nas pontas */}
              <div className="absolute top-2 left-2 w-2 h-2 border-t border-l border-[#8A6B34]"></div>
              <div className="absolute bottom-2 right-2 w-2 h-2 border-b border-r border-[#8A6B34]"></div>

              <div className="flex flex-col md:flex-row items-start gap-6 md:gap-8">
                <span className="text-4xl sm:text-5xl font-black text-[#C6A15B] font-mono select-none opacity-80">{step.number}</span>
                <div className="flex-1 space-y-4">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold text-[#EDE3CE] mb-2 tracking-wider" style={{ fontFamily: 'Cinzel, serif' }}>{step.title}</h3>
                    <p className="text-[#9C9486] leading-relaxed text-sm sm:text-base">{step.description}</p>
                  </div>

                  {/* Links de canais */}
                  {step.links && (
                    <div className="flex flex-wrap gap-3 pt-2">
                      {step.links.map((link, idx) => (
                        <a 
                          key={idx} 
                          href={link.url} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className={`inline-flex items-center gap-2.5 px-6 py-3 rounded-lg text-xs font-bold uppercase tracking-[0.15em] transition-all shadow-md ${link.color}`}
                        >
                          {link.icon}
                          {link.label}
                        </a>
                      ))}
                    </div>
                  )}
                  
                  {/* Marcadores */}
                  <div className="grid sm:grid-cols-3 gap-3 pt-3 border-t border-[#2E2820]">
                    {step.items.map((item, i) => (
                      <div key={i} className="flex items-center gap-2.5 text-xs text-[#9C9486] font-medium">
                        <svg className="w-4 h-4 text-[#C6A15B] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7"></path>
                        </svg>
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Card Final de Suporte */}
        <div className="mt-16 bg-[#171310] border border-[#2E2820] p-10 rounded-xl text-center shadow-2xl max-w-3xl mx-auto space-y-6 relative">
          <div className="absolute top-2 left-2 w-2 h-2 border-t border-l border-[#8A6B34]"></div>
          <div className="absolute bottom-2 right-2 w-2 h-2 border-b border-r border-[#8A6B34]"></div>

          <div className="space-y-2">
            <h2 className="text-2xl font-bold text-[#EDE3CE] tracking-wider" style={{ fontFamily: 'Cinzel, serif' }}>Ainda com dúvidas?</h2>
            <p className="text-[#9C9486] max-w-lg mx-auto text-sm leading-relaxed">Nossa curadoria está pronta para te atender e garantir que sua coleção de cartas cresça com total segurança.</p>
          </div>
          
          <a 
            href="https://wa.me/5551991016371" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-block bg-[#C6A15B] hover:bg-[#E6C67C] text-[#0C0A08] font-bold px-8 py-3.5 rounded-lg text-xs uppercase tracking-[0.2em] transition-all shadow-md cursor-pointer"
          >
            Chamar no WhatsApp Suporte
          </a>
        </div>
      </div>
    </main>
  );
}