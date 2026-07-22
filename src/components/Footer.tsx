"use client";

import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-[#120E0B] text-[#EDE3CE] pt-16 pb-12 px-6 border-t-2 border-[#2E2820] relative shadow-[0_-10px_30px_rgba(0,0,0,0.5)]">
      {/* Detalhes ornamentais nas pontas superiores */}
      <div className="absolute top-0 left-6 w-3 h-3 border-t-2 border-l-2 border-[#8A6B34]"></div>
      <div className="absolute top-0 right-6 w-3 h-3 border-t-2 border-r-2 border-[#8A6B34]"></div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 relative z-10">
        
        {/* Marca */}
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-[#C6A15B] tracking-wider" style={{ fontFamily: 'Cinzel, serif' }}>
            AG FOUNDER TCG
          </h3>
          <p className="text-[#9C9486] text-xs sm:text-sm leading-relaxed">
            Curadoria, cartas originais e entrega rápida para todo Brasil.
          </p>
        </div>

        {/* Navegação */}
        <div className="space-y-4">
          <h4 className="font-bold text-xs uppercase tracking-[0.2em] text-[#C6A15B]" style={{ fontFamily: 'Cinzel, serif' }}>Navegar</h4>
          <ul className="space-y-2.5 text-xs text-[#9C9486]">
            <li><Link href="/cards" className="hover:text-[#EDE3CE] transition-colors">Catálogo de Cartas</Link></li>
            <li><Link href="/produtos" className="hover:text-[#EDE3CE] transition-colors">Produtos</Link></li>
            <li><Link href="/faq" className="hover:text-[#EDE3CE] transition-colors">Como funciona</Link></li>
            <li><Link href="/avaliacoes" className="hover:text-[#EDE3CE] transition-colors">Avaliações</Link></li>
          </ul>
        </div>

        {/* Atendimento */}
        <div className="space-y-4">
          <h4 className="font-bold text-xs uppercase tracking-[0.2em] text-[#C6A15B]" style={{ fontFamily: 'Cinzel, serif' }}>Atendimento</h4>
          <ul className="space-y-2.5 text-xs text-[#9C9486]">
            <li>
              <Link href="/contato" className="hover:text-[#EDE3CE] transition-colors flex items-center gap-3">
                <svg className="w-4 h-4 text-[#C6A15B]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"/></svg>
                Fale Conosco
              </Link>
            </li>
            <li>
              <a href="https://wa.me/5551991016371" target="_blank" rel="noopener noreferrer" className="hover:text-[#EDE3CE] transition-colors flex items-center gap-3">
                <svg className="w-4 h-4 text-[#C6A15B]" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
                WhatsApp Suporte
              </a>
            </li>
            <li>
              <a href="https://chat.whatsapp.com/BMj9MaprUD32iQFg6QJ7uy" target="_blank" rel="noopener noreferrer" className="hover:text-[#EDE3CE] transition-colors flex items-center gap-3">
                <svg className="w-4 h-4 text-[#C6A15B]" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/></svg>
                Grupo WhatsApp ↗
              </a>
            </li>
            <li>
              <a href="https://www.instagram.com/agfoundertcg?igsh=MXJ3aDNubWh2YnNqag==" target="_blank" rel="noopener noreferrer" className="hover:text-[#EDE3CE] transition-colors flex items-center gap-3">
                <svg className="w-4 h-4 text-[#C6A15B]" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37zm1.5-4.87h.01M12 21h6a2 2 0 002-2V7a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2h6z"/></svg>
                Instagram ↗
              </a>
            </li>
            <li>
              <a href="mailto:agfoundertcg@gmail.com?subject=Atendimento%20AGZARD%20TCG&body=Olá%20AGZARD%20TCG,%20gostaria%20de%20mais%20informações." className="hover:text-[#EDE3CE] transition-colors flex items-center gap-3">
                <svg className="w-4 h-4 text-[#C6A15B]" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                </svg>
                agfoundertcg@gmail.com
              </a>
            </li>
          </ul>
        </div>

        {/* Legal */}
        <div className="space-y-4">
          <h4 className="font-bold text-xs uppercase tracking-[0.2em] text-[#C6A15B]" style={{ fontFamily: 'Cinzel, serif' }}>Legal</h4>
          <ul className="space-y-2.5 text-xs text-[#9C9486]">
            <li><Link href="/terms" className="hover:text-[#EDE3CE] transition-colors">Termos de Uso</Link></li>
            <li><Link href="/terms" className="hover:text-[#EDE3CE] transition-colors">Privacidade</Link></li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-[#2E2820] text-center text-[11px] text-[#9C9486]/70 space-y-1 relative z-10">
        <p>© 2026 AG FOUNDER TCG — Todos os direitos reservados.</p>
        <p>CNPJ: 50.214.698/0001-16</p>
      </div>
    </footer>
  );
}