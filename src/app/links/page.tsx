import Link from 'next/link';
import Image from 'next/image';

export default function LinksPage() {
  return (
    <main className="min-h-screen bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-[#18130e] via-[#0C0A08] to-[#0C0A08] text-[#EDE3CE] relative overflow-x-hidden flex flex-col items-center justify-between px-4 py-8 sm:px-6 sm:py-12">
      
      {/* Efeito de luz ambiente de fundo (Glow Dourado centralizado e suave) */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 sm:w-96 sm:h-96 bg-[#C6A15B]/10 rounded-full blur-[110px] pointer-events-none"></div>

      {/* Conteúdo Centralizado */}
      <div className="w-full max-w-sm sm:max-w-md mx-auto space-y-6 sm:space-y-8 relative z-10 my-auto">
        
        {/* Cabeçalho com o Logotipo dos Dragões */}
        <div className="flex flex-col items-center text-center space-y-3 sm:space-y-4">
          
          <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-2xl p-1 bg-gradient-to-b from-[#C6A15B]/40 via-[#2E2820] to-[#0C0A08] shadow-2xl shadow-black/90 flex items-center justify-center overflow-hidden border border-[#C6A15B]/40 group hover:scale-105 transition-transform duration-500">
            <div className="absolute inset-0 bg-[#C6A15B]/5 group-hover:bg-[#C6A15B]/15 transition-colors duration-500"></div>
            
            <Image 
              src="/icon.png" 
              alt="AG Founder TCG Logo" 
              width={90} 
              height={90} 
              className="object-contain rounded-xl drop-shadow-[0_4px_12px_rgba(198,161,91,0.4)]"
              priority
            />
          </div>

          <div className="space-y-1.5">
            <h1 className="text-xl sm:text-2xl font-bold tracking-widest text-[#EDE3CE]" style={{ fontFamily: 'Cinzel, serif' }}>
              AG FOUNDER TCG
            </h1>
            <div className="flex items-center justify-center gap-2 pt-0.5">
              <span className="w-5 h-px bg-[#8A6B34]"></span>
              <p className="text-[9px] sm:text-[10px] tracking-[0.3em] text-[#C6A15B] font-semibold uppercase">
                Curadoria Exclusiva
              </p>
              <span className="w-5 h-px bg-[#8A6B34]"></span>
            </div>
          </div>

          {/* Badge de Status / Atendimento */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#161310] border border-[#2E2820] text-[10px] tracking-wider text-[#9C9486] shadow-inner">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span>Pronta Entrega · Envio para o Brasil</span>
          </div>
        </div>

        {/* Lista de Botões Interativos */}
        <div className="space-y-3.5 pt-2">
          
          {/* WhatsApp */}
          <a
            href="https://chat.whatsapp.com/BMj9MaprUD32iQFg6QJ7uy" 
            target="_blank"
            rel="noopener noreferrer"
            className="group relative w-full p-4 rounded-xl flex items-center justify-between font-medium text-xs sm:text-sm bg-gradient-to-r from-emerald-700 to-emerald-600 hover:from-emerald-600 hover:to-emerald-500 text-white shadow-lg shadow-emerald-950/60 hover:shadow-[0_0_25px_rgba(16,185,129,0.35)] border border-emerald-400/40 hover:-translate-y-1 active:scale-[0.96] transition-all duration-300 ease-out"
          >
            <span className="flex items-center gap-3 tracking-wide">
              <svg className="w-5 h-5 text-emerald-100 shrink-0 group-hover:scale-110 transition-transform duration-300" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
              Entrar no Grupo do WhatsApp
            </span>
            <span className="text-emerald-200 font-semibold group-hover:translate-x-1.5 transition-transform duration-300">→</span>
          </a>

          {/* Site Oficial */}
          <Link
            href="/"
            className="group relative w-full p-4 rounded-xl flex items-center justify-between font-medium text-xs sm:text-sm bg-[#161310]/90 hover:bg-[#1C1712] text-[#EDE3CE] border border-[#2E2820] hover:border-[#C6A15B]/70 shadow-md hover:shadow-[0_0_20px_rgba(198,161,91,0.15)] hover:-translate-y-1 active:scale-[0.96] transition-all duration-300 ease-out"
          >
            <span className="flex items-center gap-3 tracking-wide">
              <svg className="w-5 h-5 text-[#C6A15B] shrink-0 group-hover:scale-110 transition-transform duration-300" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
              </svg>
              Site Oficial · Ver Catálogo
            </span>
            <span className="text-[#8A6B34] group-hover:text-[#C6A15B] group-hover:translate-x-1.5 transition-all duration-300">→</span>
          </Link>

          {/* Instagram */}
          <a
            href="https://www.instagram.com/agfoundertcg?igsh=MXJ3aDNubWh2YnNqag%3D%3D" 
            target="_blank"
            rel="noopener noreferrer"
            className="group relative w-full p-4 rounded-xl flex items-center justify-between font-medium text-xs sm:text-sm bg-[#161310]/90 hover:bg-[#1C1712] text-[#EDE3CE] border border-[#2E2820] hover:border-[#C6A15B]/70 shadow-md hover:shadow-[0_0_20px_rgba(198,161,91,0.15)] hover:-translate-y-1 active:scale-[0.96] transition-all duration-300 ease-out"
          >
            <span className="flex items-center gap-3 tracking-wide">
              <svg className="w-5 h-5 text-[#C6A15B] shrink-0 group-hover:scale-110 transition-transform duration-300" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
              </svg>
              Instagram · @agfoundertcg
            </span>
            <span className="text-[#8A6B34] group-hover:text-[#C6A15B] group-hover:translate-x-1.5 transition-all duration-300">→</span>
          </a>

          {/* Facebook */}
          <a
            href="https://www.facebook.com/people/AG-Founder-TCG/61592560232110/?mibextid=wwXIfr&rdid=SK3SorsRFAkTVXUK&share_url=https%3A%2F%2Fwww.facebook.com%2Fshare%2F1915k5ZnFn%2F%3Fmibextid%3DwwXIfr" 
            target="_blank"
            rel="noopener noreferrer"
            className="group relative w-full p-4 rounded-xl flex items-center justify-between font-medium text-xs sm:text-sm bg-[#161310]/90 hover:bg-[#1C1712] text-[#EDE3CE] border border-[#2E2820] hover:border-[#C6A15B]/70 shadow-md hover:shadow-[0_0_20px_rgba(198,161,91,0.15)] hover:-translate-y-1 active:scale-[0.96] transition-all duration-300 ease-out"
          >
            <span className="flex items-center gap-3 tracking-wide">
              <svg className="w-5 h-5 text-[#C6A15B] shrink-0 group-hover:scale-110 transition-transform duration-300" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3.5l.5-4H14V7a1 1 0 011-1h3z" />
              </svg>
              Facebook Oficial
            </span>
            <span className="text-[#8A6B34] group-hover:text-[#C6A15B] group-hover:translate-x-1.5 transition-all duration-300">→</span>
          </a>

          {/* Discord (Indisponível / Em breve) */}
          <div
            className="w-full p-4 rounded-xl flex items-center justify-between font-medium text-xs sm:text-sm bg-[#120F0C]/50 text-[#7A7265] border border-[#221D17] cursor-not-allowed select-none"
          >
            <span className="flex items-center gap-3 opacity-60">
              <svg className="w-5 h-5 text-[#7A7265] shrink-0" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.317 4.37a19.791 19.791 0 00-4.885-1.515.074.074 0 00-.079.03c-.21.375-.444.864-.608 1.25a18.27 18.27 0 00-5.487 0 12.64 12.64 0 00-.617-1.25.077.077 0 00-.079-.03A19.736 19.736 0 003.677 4.37a.07.07 0 00-.032.027C.533 9.046-.32 13.58.099 18.057a.082.072 0 00.031.057 19.9 19.9 0 005.993 3.03.078.078 0 00.084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.01-.09-.024-.121a14.075 14.075 0 01-1.874-.894.077.077 0 01-.008-.128c.126-.093.252-.19.372-.287a.075.077 0 01.077-.011c3.92 1.793 8.18 1.793 12.061 0a.073.074 0 01.078.009c.12.099.246.195.373.289a.077.077 0 01-.006.127 12.299 12.299 0 01-1.873.894.077.077 0 00-.025.122c.36.698.772 1.362 1.225 1.993a.076.077 0 00.084.028 19.839 19.9 0 006.002-3.03.077.077 0 00.032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 00-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.156-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.156 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.156-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.156 2.418z" />
              </svg>
              Discord
            </span>
            <span className="text-[9px] uppercase tracking-[0.25em] px-2.5 py-1 bg-[#1F1913] border border-[#362D22] rounded text-[#C6A15B] font-semibold">
              Em breve
            </span>
          </div>

        </div>

      </div>

      {/* Rodapé Compacto */}
      <div className="w-full pt-6 text-center space-y-1 relative z-10">
        <p className="text-[10px] tracking-widest text-[#7A7265] uppercase">
          AG Founder TCG · 2026
        </p>
      </div>

    </main>
  );
}