"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { supabase } from '../utils/supabase';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [userName, setUserName] = useState<string | null>(null);

  useEffect(() => {
    // Função para buscar o nome do usuário
    const fetchUser = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (session?.user) {
        const { data: perfil } = await supabase
          .from('perfis')
          .select('nome')
          .eq('id', session.user.id)
          .single();
        
        if (perfil?.nome) {
          setUserName(perfil.nome.split(' ')[0]);
        }
      }
    };

    fetchUser();

    // Listener para atualizar o nome em tempo real se o usuário logar/deslogar
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (session?.user) {
        fetchUser();
      } else {
        setUserName(null);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  return (
    <nav className={`fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[92%] max-w-5xl bg-[#171310]/95 backdrop-blur-md border border-[#8A6B34]/40 ${isOpen ? 'rounded-2xl' : 'rounded-2xl md:rounded-full'} py-3.5 px-6 md:px-8 shadow-[0_10px_30px_rgba(0,0,0,0.8)] transition-all duration-300`}>
      <div className="flex items-center justify-between">
        
        {/* Logo */}
        <Link 
          href="/" 
          className="text-base sm:text-lg md:text-xl font-bold tracking-wider text-[#EDE3CE] hover:text-[#C6A15B] transition-colors whitespace-nowrap" 
          style={{ fontFamily: 'Cinzel, serif' }}
        >
          AG FOUNDER <span className="text-[#C6A15B]">TCG</span>
        </Link>

        {/* Links Desktop */}
        <div className="hidden md:flex items-center gap-6 text-xs uppercase tracking-[0.2em] font-medium text-[#9C9486]">
          <Link href="/produtos" className="hover:text-[#EDE3CE] transition-colors">Produtos</Link>
          <Link href="/cards" className="hover:text-[#EDE3CE] transition-colors">Catálogo</Link>
          <Link href="/faq" className="hover:text-[#EDE3CE] transition-colors">Como funciona</Link>
          <Link href="/avaliacoes" className="hover:text-[#EDE3CE] transition-colors">Avaliações</Link>
          
          <a 
            href="https://chat.whatsapp.com/BMj9MaprUD32iQFg6QJ7uy" 
            target="_blank" 
            rel="noopener noreferrer"
            className="bg-[#C6A15B] hover:bg-[#E6C67C] text-[#0C0A08] px-4 py-2 rounded-full text-[10px] font-bold transition-all duration-300 hover:scale-105 shadow-[0_0_15px_rgba(198,161,91,0.4)] tracking-[0.2em]"
          >
            Comunidade
          </a>
        </div>

        {/* Ações Direita (Minha Conta Desktop + Hambúrguer Mobile) */}
        <div className="flex items-center gap-3">
          <Link 
            href="/my-account" 
            className="hidden md:inline-block bg-[#C6A15B] hover:bg-[#E6C67C] text-[#0C0A08] text-[10px] font-bold px-6 py-2.5 rounded-full transition-all duration-300 hover:scale-105 shadow-[0_0_15px_rgba(198,161,91,0.4)] tracking-[0.2em] uppercase whitespace-nowrap"
          >
            {userName ? `Olá, ${userName}` : "Minha Conta"}
          </Link>

          {/* Botão Hambúrguer Mobile */}
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-[#C6A15B] p-2 focus:outline-none cursor-pointer rounded-lg bg-[#0C0A08] border border-[#8A6B34]/30"
            aria-label="Menu"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Menu Mobile Expandido */}
      {isOpen && (
        <div className="md:hidden mt-4 pt-4 border-t border-[#2E2820] flex flex-col space-y-3 text-xs uppercase tracking-[0.2em] font-medium text-[#EDE3CE] animate-fadeIn pb-2">
          <Link 
            href="/my-account" 
            onClick={() => setIsOpen(false)}
            className="bg-[#C6A15B] text-[#0C0A08] font-bold py-2.5 px-4 rounded-lg flex items-center justify-center gap-2 shadow-md text-center mb-1"
          >
            <span>👤</span> {userName ? `Olá, ${userName}` : "Minha Conta"}
          </Link>
          <Link 
            href="/produtos" 
            onClick={() => setIsOpen(false)}
            className="hover:text-[#C6A15B] transition-colors py-2 px-3 rounded bg-[#0C0A08]/60 border border-[#2E2820]"
          >
            Produtos
          </Link>
          <Link 
            href="/cards" 
            onClick={() => setIsOpen(false)}
            className="hover:text-[#C6A15B] transition-colors py-2 px-3 rounded bg-[#0C0A08]/60 border border-[#2E2820]"
          >
            Catálogo de Cartas
          </Link>
          <Link 
            href="/faq" 
            onClick={() => setIsOpen(false)}
            className="hover:text-[#C6A15B] transition-colors py-2 px-3 rounded bg-[#0C0A08]/60 border border-[#2E2820]"
          >
            Como funciona
          </Link>
          <Link 
            href="/avaliacoes" 
            onClick={() => setIsOpen(false)}
            className="hover:text-[#C6A15B] transition-colors py-2 px-3 rounded bg-[#0C0A08]/60 border border-[#2E2820]"
          >
            Avaliações
          </Link>
          <a 
            href="https://chat.whatsapp.com/BMj9MaprUD32iQFg6QJ7uy" 
            target="_blank" 
            rel="noopener noreferrer"
            onClick={() => setIsOpen(false)}
            className="bg-[#25D366] text-white font-bold py-2.5 px-4 rounded-lg flex items-center justify-center gap-2 shadow-md text-center mt-2"
          >
            <span>💬</span> Grupo WhatsApp Oficial ↗
          </a>
        </div>
      )}
    </nav>
  );
}