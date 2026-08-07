"use client";

import React from 'react';
import Link from 'next/link';
import { ALL_PRODUCTS } from '../data/products';
import ProductCard from '../components/ProductCard';

export default function Home() {
  // Pega até 8 produtos ativos e marcados como destaque
  const featuredProducts = ALL_PRODUCTS.filter((p) => p.isActive !== false && p.destaque === true).slice(0, 8);

  const auctionServices = [
    { title: "Leilões", desc: "Em breve, teremos dias exclusivo para leilão ao vivo no grupo do WhatsApp, com cartas selecionadas e procedência garantida." },
    { title: "Pagamentos", desc: "Vencimento sempre às sextas-feiras. PIX ou cartão (taxa da plataforma Infinity) — comprovante enviado pela plataforma." },
    { title: "Envios & Frete", desc: "Envios às quintas via SEDEX ou PAC, sempre com seguro. R$15 OFF a partir de R$300/mês." },
    { title: "Processo", desc: "Correlação dos arremates em até 48h após os leilões. Permitido acumular cartas pra economizar no frete." },
    { title: "Anúncios na grupo", desc: "No grupo, somente anúncios e links criados pela plataforma, na loja. Não é permitida a venda de produtos lacrados." },
    { title: "Links & Divulgações", desc: "Proibida a divulgação de links de outros grupos. Comunidade segura, respeitosa e transparente." }
  ];

  return (
    <main className="min-h-screen bg-[#0C0A08] text-[#EDE3CE] selection:bg-[#C6A15B] selection:text-[#0C0A08]">
      
      {/* 1. HERO SECTION IMPONENTE */}
      <section className="relative pt-40 pb-24 sm:pt-48 sm:pb-32 px-4 sm:px-10 overflow-hidden border-b border-[#2E2820]">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-[#C6A15B]/10 blur-[120px] rounded-full pointer-events-none"></div>

        <div className="max-w-5xl mx-auto text-center space-y-6 relative z-10">
          <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.4em] text-[#C6A15B] bg-[#171310] border border-[#2E2820] px-4 py-1.5 rounded-full shadow-lg">
            AG FOUNDER TCG · CURADORIA EXCLUSIVA
          </span>
          
          <h1 className="text-4xl sm:text-7xl font-bold tracking-wider text-[#EDE3CE] leading-tight" style={{ fontFamily: 'Cinzel, serif' }}>
            A raridade que você busca, <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#C6A15B] via-[#E6C67C] to-[#C6A15B]">
              disponível agora.
            </span>
          </h1>

          <p className="max-w-2xl mx-auto text-sm sm:text-base text-[#9C9486] leading-relaxed">
            Acervo premium de cartas avulsas (singles) com rigor absoluto em conservação. 
            Do colecionador para o colecionador, sem intermediários.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link 
              href="/cards"
              className="w-full sm:w-auto bg-[#C6A15B] hover:bg-[#D4B06A] text-[#0C0A08] px-8 py-4 rounded-xl font-bold text-xs uppercase tracking-widest transition-all shadow-xl shadow-[#C6A15B]/20 text-center"
            >
              Explorar O Acervo
            </Link>
            <Link 
              href="https://chat.whatsapp.com/BMj9MaprUD32iQFg6QJ7uy"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto bg-[#171310] hover:bg-[#201A16] border border-[#2E2820] text-[#EDE3CE] px-8 py-4 rounded-xl font-bold text-xs uppercase tracking-widest transition-all text-center flex items-center justify-center gap-2"
            >
              Entrar no grupo
            </Link>
          </div>
        </div>
      </section>

      {/* 2. DIFERENCIAIS DA LOJA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-10 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          <div className="bg-[#171310] border border-[#2E2820] p-6 rounded-2xl space-y-2 relative overflow-hidden group hover:border-[#C6A15B]/50 transition-all">
            <div className="text-[#C6A15B] font-bold text-lg mb-1" style={{ fontFamily: 'Cinzel, serif' }}>I. Rigor NM / Mint</div>
            <p className="text-xs text-[#9C9486] leading-relaxed">
              Cartas avaliadas minuciosamente para garantir o mais alto padrão de conservação para coleções exigentes.
            </p>
          </div>

          <div className="bg-[#171310] border border-[#2E2820] p-6 rounded-2xl space-y-2 relative overflow-hidden group hover:border-[#C6A15B]/50 transition-all">
            <div className="text-[#C6A15B] font-bold text-lg mb-1" style={{ fontFamily: 'Cinzel, serif' }}>II. Envio Seguro</div>
            <p className="text-xs text-[#9C9486] leading-relaxed">
              Embalagem reforçada, cartas raras com sleeves e toda a segurança que seu produto será entregue em perfeito estado.
            </p>
          </div>

          <div className="bg-[#171310] border border-[#2E2820] p-6 rounded-2xl space-y-2 relative overflow-hidden group hover:border-[#C6A15B]/50 transition-all">
            <div className="text-[#C6A15B] font-bold text-lg mb-1" style={{ fontFamily: 'Cinzel, serif' }}>III. Curadoria Rara</div>
            <p className="text-xs text-[#9C9486] leading-relaxed">
              Seleção focada em edições especiais, artes raras e cartas desejadas por colecionadores de todo o Brasil.
            </p>
          </div>

        </div>
      </section>

      {/* 3. DESTAQUES DO ACERVO */}
      <section className="max-w-7xl mx-auto px-4 sm:px-10 pb-24">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-10 gap-4 border-b border-[#2E2820] pb-6">
          <div>
            <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#C6A15B]">VITRINE EM DESTAQUE</span>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-wider text-[#EDE3CE] mt-1" style={{ fontFamily: 'Cinzel, serif' }}>
              Destaques Recentes
            </h2>
          </div>
          <Link 
            href="/cards"
            className="text-xs font-semibold uppercase tracking-widest text-[#C6A15B] hover:text-[#E6C67C] transition-colors flex items-center gap-2"
          >
            Ver catálogo completo →
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {featuredProducts.map((carta) => (
            <ProductCard 
              key={carta.id} 
              {...carta} 
            />
          ))}
        </div>
      </section>

      {/* 4. LEILÕES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-10 pb-24">
        <div className="text-center mb-12">
            <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#C6A15B]">NOSSOS SERVIÇOS</span>
            <h2 className="text-3xl sm:text-5xl font-bold text-[#EDE3CE] mt-2" style={{ fontFamily: 'Cinzel, serif' }}>Leilões</h2>
            <p className="text-[#9C9486] mt-4 max-w-lg mx-auto">Uma experiência segura e transparente para encontrar cartas especiais, disputar ao vivo e receber tudo com cuidado.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {auctionServices.map((service, index) => (
                <div key={index} className="bg-[#171310] border border-[#2E2820] p-8 rounded-2xl hover:border-[#C6A15B]/30 transition-all">
                    <h3 className="text-[#C6A15B] font-bold text-xl mb-4" style={{ fontFamily: 'Cinzel, serif' }}>{service.title}</h3>
                    <p className="text-sm text-[#9C9486] leading-relaxed">{service.desc}</p>
                </div>
            ))}
        </div>
      </section>

      {/* 5. SEÇÃO COLEÇÃO PREMIUM COM A IMAGEM TRIOPKM.PNG */}
      <section className="max-w-7xl mx-auto px-4 sm:px-10 pb-28">
        <div className="bg-[#15120F] border border-[#2A231C] rounded-[32px] p-8 sm:p-14 relative overflow-hidden flex flex-col lg:flex-row items-center justify-between gap-12 shadow-2xl">
          
          {/* Lado Esquerdo: Textos e Ícones */}
          <div className="space-y-6 max-w-xl">
            <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#C6A15B]">COLEÇÃO PREMIUM</span>
            
            <h2 className="text-3xl sm:text-5xl font-bold tracking-wider text-[#EDE3CE] leading-tight" style={{ fontFamily: 'Cinzel, serif' }}>
              Cartas raras e selecionadas com procedência
            </h2>

            <p className="text-sm sm:text-base text-[#9C9486] leading-relaxed">
              Cada single em nossos leilões e no acervo é rigorosamente avaliada quanto à autenticidade e estado de conservação. Trabalhamos por paixão ao hobby para proteger e valorizar a sua coleção.
            </p>

            <div className="space-y-3 pt-2">
              <div className="flex items-center gap-3.5 text-xs sm:text-sm text-[#EDE3CE]">
                <div className="w-8 h-8 rounded-full bg-[#1F1A15] border border-[#332A22] flex items-center justify-center text-[#C6A15B] shrink-0 text-xs">★</div>
                <span>Cartas verificadas por colecionadores</span>
              </div>
              <div className="flex items-center gap-3.5 text-xs sm:text-sm text-[#EDE3CE]">
                <div className="w-8 h-8 rounded-full bg-[#1F1A15] border border-[#332A22] flex items-center justify-center text-[#C6A15B] shrink-0 text-xs">✓</div>
                <span>Procedência garantida em todas as singles</span>
              </div>
              <div className="flex items-center gap-3.5 text-xs sm:text-sm text-[#EDE3CE]">
                <div className="w-8 h-8 rounded-full bg-[#1F1A15] border border-[#332A22] flex items-center justify-center text-[#C6A15B] shrink-0 text-xs">❖</div>
                <span>Atendimento personalizado de fã para fã</span>
              </div>
            </div>
          </div>

          {/* Lado Direito: Imagem triopkm.png com a Tag "ORIGINAL TCG" */}
          <div className="w-full lg:w-auto flex justify-center relative">
            <div className="relative p-2">
              
              {/* Tag Superior Direita */}
              <div className="absolute -top-3.5 right-4 z-20 bg-[#C6A15B] text-[#0C0A08] text-[10px] font-bold px-3.5 py-1 rounded-full uppercase tracking-widest shadow-md">
                ORIGINAL TCG
              </div>

              {/* Imagem das Cartas */}
              <img 
                src="/images/triopkm.png" 
                alt="Cartas Raras Pokémon" 
                className="w-full max-w-[340px] sm:max-w-[400px] h-auto object-contain drop-shadow-2xl relative z-10"
              />

            </div>
          </div>

        </div>
      </section>

      {/* 6. CALL TO ACTION FINAL (ACIMA DO FOOTER) */}
      <section className="bg-[#171310] border-t border-b border-[#2E2820] py-20 px-4">
        <div className="max-w-4xl mx-auto bg-[#0C0A08] border border-[#2E2820] rounded-3xl p-8 sm:p-14 text-center space-y-8 shadow-2xl relative overflow-hidden">
          
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-48 bg-[#C6A15B]/5 blur-[100px] pointer-events-none"></div>

          <div className="space-y-3 relative z-10">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-wider text-[#EDE3CE]" style={{ fontFamily: 'Cinzel, serif' }}>
              Pronto para começar?
            </h2>
            <p className="text-sm sm:text-base text-[#9C9486] max-w-lg mx-auto leading-relaxed">
              Entre no grupo do WhatsApp, participe dos leilões e acesse sua conta pra gerenciar seus pedidos e novidades.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2 relative z-10">
            {/* Botão WhatsApp correto */}
            <Link 
              href="https://chat.whatsapp.com/BMj9MaprUD32iQFg6QJ7uy"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto bg-[#C6A15B] hover:bg-[#D4B06A] text-[#0C0A08] px-8 py-4 rounded-xl font-bold text-xs uppercase tracking-widest transition-all shadow-xl shadow-[#C6A15B]/20 flex items-center justify-center gap-2"
            >
              <span>💬</span> ENTRAR NO GRUPO →
            </Link>

            {/* Botão Área do Cliente (Minha Conta) */}
            <Link 
              href="/minha-conta"
              className="w-full sm:w-auto bg-[#171310] hover:bg-[#201A16] border border-[#2E2820] text-[#EDE3CE] px-8 py-4 rounded-xl font-bold text-xs uppercase tracking-widest transition-all flex items-center justify-center gap-2"
            >
              <span>👤</span> Área do Cliente
            </Link>
          </div>

        </div>
      </section>

    </main>
  );
}