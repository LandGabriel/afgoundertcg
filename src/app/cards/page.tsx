"use client";

import React, { useState, useMemo, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useCart } from '../../context/CartContext';
import { ALL_PRODUCTS } from '../../data/products';
import ProductCard from '../../components/ProductCard';

function CartasContent() {
  const searchParams = useSearchParams();
  const setParam = searchParams.get('set');

  const [search, setSearch] = useState("");
  const [searchType, setSearchType] = useState<'name' | 'artist'>('name');
  const [selectedColecao, setSelectedColecao] = useState('ALL');

  // Extrair edições (coleções) únicas para o seletor
  const colecoes = useMemo(() => {
    const set = new Set<string>();
    ALL_PRODUCTS.forEach((p) => {
      if (p.colecao) set.add(p.colecao);
    });
    return Array.from(set).sort();
  }, []);

  const filteredCards = ALL_PRODUCTS.filter((carta) => {
    // Mantém a regra de só mostrar ativos
    if (carta.isActive === false) return false;

    // Filtro por Coleção via URL (parâmetro ?set=...)
    if (setParam) {
      const cardColecao = (carta.colecao || "").toLowerCase().trim();
      const targetName = decodeURIComponent(setParam).toLowerCase().trim();
      if (!cardColecao.includes(targetName) && !targetName.includes(cardColecao)) return false;
    }

    // Filtro por Edição selecionada no select
    if (selectedColecao !== 'ALL') {
      if (carta.colecao !== selectedColecao) return false;
    }

    // Filtro por Texto (Nome/Número ou Artista baseado no botão selecionado)
    const query = search.toLowerCase().trim();
    if (!query) return true;

    return searchType === 'name' 
      ? carta.title.toLowerCase().includes(query) || (carta.numero && carta.numero.includes(query))
      : carta.artista?.toLowerCase().includes(query);
  });

  return (
    <main className="min-h-screen bg-[#0C0A08] text-[#EDE3CE]">
      <div className="pt-36 sm:pt-48 pb-24 max-w-7xl mx-auto px-4 sm:px-10">
        
        {/* Hero Section */}
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-3">
          <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#C6A15B]">AG FOUNDER TCG · SINGLES & ACERVO</span>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-wider text-[#EDE3CE]" style={{ fontFamily: 'Cinzel, serif' }}>
            O Acervo Definitivo
          </h1>
          {setParam && (
            <div className="pt-2">
              <span className="text-xs text-[#C6A15B] bg-[#171310] border border-[#2E2820] px-3 py-1 rounded-full">
                Filtrando edição: <strong className="text-white">{decodeURIComponent(setParam)}</strong>
                <Link href="/cards" className="ml-2 text-red-400 hover:underline">✕ Limpar</Link>
              </span>
            </div>
          )}
        </div>

        {/* Painel de Filtros e Busca (Redesenhado com Estilo Premium) */}
        <div className="bg-[#171310] border border-[#2E2820] p-5 sm:p-8 rounded-2xl shadow-2xl mb-10 space-y-5 relative overflow-hidden">
          
          {/* Linha de luz sutil no topo do card */}
          <div className="absolute top-0 left-1/4 w-1/2 h-px bg-gradient-to-r from-transparent via-[#C6A15B]/40 to-transparent"></div>

          <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
            
            {/* Botões de Alternância (Cards / Artista) */}
            <div className="flex items-center bg-[#0C0A08] p-1.5 rounded-xl border border-[#2E2820]">
              <button
                onClick={() => setSearchType('name')}
                className={`flex-1 sm:flex-none px-5 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                  searchType === 'name' 
                    ? 'bg-[#C6A15B] text-[#0C0A08] shadow-lg shadow-[#C6A15B]/20' 
                    : 'text-[#9C9486] hover:text-[#EDE3CE]'
                }`}
              >
                Cards (Nome / No.)
              </button>
              <button
                onClick={() => setSearchType('artist')}
                className={`flex-1 sm:flex-none px-5 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                  searchType === 'artist' 
                    ? 'bg-[#C6A15B] text-[#0C0A08] shadow-lg shadow-[#C6A15B]/20' 
                    : 'text-[#9C9486] hover:text-[#EDE3CE]'
                }`}
              >
                Artista
              </button>
            </div>

            {/* Dropdown / Seletor de Edições */}
            <div className="w-full lg:w-72">
              <select
                value={selectedColecao}
                onChange={(e) => setSelectedColecao(e.target.value)}
                className="w-full bg-[#0C0A08] border border-[#2E2820] text-xs text-[#EDE3CE] px-4 py-3 rounded-xl focus:outline-none focus:border-[#C6A15B] transition-all cursor-pointer shadow-inner"
              >
                <option value="ALL">Todas as Edições</option>
                {colecoes.map((col) => (
                  <option key={col} value={col}>{col}</option>
                ))}
              </select>
            </div>

          </div>

          {/* Input de Busca com Ícone de Lupa */}
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8A6B34]">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </span>
            <input 
              type="text" 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={searchType === 'name' ? "Buscar por nome do Pokémon ou número (ex: Charizard, 013)..." : "Buscar por nome do artista (ex: Saboteri, 5ban)..."}
              className="w-full bg-[#0C0A08] border border-[#2E2820] pl-11 pr-4 py-3.5 rounded-xl text-sm text-[#EDE3CE] focus:outline-none focus:border-[#C6A15B] placeholder-[#7A7265] transition-all shadow-inner"
            />
          </div>

          {/* Rodapé com Contador e Botão de Limpar */}
          <div className="flex items-center justify-between pt-2 border-t border-[#2E2820]/60 text-xs text-[#9C9486]">
            <span>Encontradas: <strong className="text-[#C6A15B]">{filteredCards.length}</strong> cartas</span>
            {(search || selectedColecao !== 'ALL' || setParam) && (
              <button
                onClick={() => { setSearch(''); setSelectedColecao('ALL'); }}
                className="text-[#C6A15B] hover:text-[#E6C67C] underline font-semibold transition-colors cursor-pointer"
              >
                Limpar filtros
              </button>
            )}
          </div>
        </div>

        {/* Grid de Cartas */}
        {filteredCards.length === 0 ? (
          <div className="text-center py-20 bg-[#171310] border border-[#2E2820] rounded-2xl space-y-3 shadow-xl">
            <p className="text-base text-[#EDE3CE]" style={{ fontFamily: 'Cinzel, serif' }}>Nenhuma carta encontrada.</p>
            <p className="text-xs text-[#9C9486]">Tente buscar por outro termo ou redefinir os filtros.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-6">
            {filteredCards.map((carta) => (
              <ProductCard 
                key={carta.id} 
                {...carta} 
              />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}

export default function Cartas() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#0C0A08] text-[#EDE3CE] flex items-center justify-center">Carregando...</div>}>
      <CartasContent />
    </Suspense>
  );
}