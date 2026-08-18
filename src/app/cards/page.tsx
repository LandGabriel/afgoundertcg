"use client";

import React, { useState, useMemo, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { ALL_PRODUCTS } from '../../data/products';
import ProductCard from '../../components/ProductCard';

// Helper para converter string de preço (ex: "R$ 1.250,50") em número (1250.50)
const parsePrice = (priceStr: string) => {
  return parseFloat(priceStr.replace('R$', '').replace('.', '').replace(',', '.').trim());
};

function CartasContent() {
  const searchParams = useSearchParams();
  const setParam = searchParams.get('set');

  const [search, setSearch] = useState("");
  const [searchType, setSearchType] = useState<'name' | 'artist'>('name');
  const [selectedColecao, setSelectedColecao] = useState('ALL');
  const [selectedRaridade, setSelectedRaridade] = useState('ALL');
  const [sortOrder, setSortOrder] = useState<'default' | 'asc' | 'desc'>('default');

  const colecoes = useMemo(() => {
    const set = new Set<string>();
    ALL_PRODUCTS.forEach((p) => { if (p.colecao) set.add(p.colecao); });
    return Array.from(set).sort();
  }, []);

  const raridades = useMemo(() => {
    const set = new Set<string>();
    ALL_PRODUCTS.forEach((p) => { if (p.raridade) set.add(p.raridade); });
    return Array.from(set).sort();
  }, []);

  // Filtro e Ordenação (com suporte ao campo 'order' e correções de tipo)
  const filteredAndSortedCards = useMemo(() => {
    const result = ALL_PRODUCTS.filter((carta) => {
      if (carta.isActive === false) return false;

      if (setParam) {
        const cardColecao = (carta.colecao || "").toLowerCase().trim();
        const targetName = decodeURIComponent(setParam).toLowerCase().trim();
        if (!cardColecao.includes(targetName) && !targetName.includes(cardColecao)) return false;
      }

      if (selectedColecao !== 'ALL' && carta.colecao !== selectedColecao) return false;
      if (selectedRaridade !== 'ALL' && carta.raridade !== selectedRaridade) return false;

      const query = search.toLowerCase().trim();
      if (!query) return true;

      return searchType === 'name' 
        ? carta.title.toLowerCase().includes(query) || (carta.numero && carta.numero.includes(query))
        : carta.artista?.toLowerCase().includes(query);
    });

    // Ordenação limpa (sem erros de const/let)
    if (sortOrder === 'asc') {
      result.sort((a, b) => parsePrice(a.price) - parsePrice(b.price));
    } else if (sortOrder === 'desc') {
      result.sort((a, b) => parsePrice(b.price) - parsePrice(a.price));
    } else {
      // Ordenação padrão por prioridade (campo 'order' do produto)
      result.sort((a, b) => {
        const orderA = a.order ?? 9999;
        const orderB = b.order ?? 9999;
        return orderA - orderB;
      });
    }

    return result;
  }, [search, searchType, selectedColecao, selectedRaridade, sortOrder, setParam]);

  return (
    <main className="min-h-screen bg-[#0C0A08] text-[#EDE3CE]">
      <div className="pt-36 sm:pt-48 pb-24 max-w-7xl mx-auto px-4 sm:px-10">
        
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-3">
          <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#C6A15B]">AG FOUNDER TCG · SINGLES & ACERVO</span>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-wider text-[#EDE3CE]" style={{ fontFamily: 'Cinzel, serif' }}>
            O Acervo Definitivo
          </h1>
        </div>

        {/* Painel de Filtros e Busca */}
        <div className="bg-[#171310] border border-[#2E2820] p-5 sm:p-8 rounded-2xl shadow-2xl mb-10 space-y-5">
          <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
            
            <div className="flex items-center bg-[#0C0A08] p-1.5 rounded-xl border border-[#2E2820]">
              <button onClick={() => setSearchType('name')} className={`flex-1 px-5 py-2 rounded-lg text-xs font-bold uppercase transition-all ${searchType === 'name' ? 'bg-[#C6A15B] text-[#0C0A08]' : 'text-[#9C9486]'}`}>Cards</button>
              <button onClick={() => setSearchType('artist')} className={`flex-1 px-5 py-2 rounded-lg text-xs font-bold uppercase transition-all ${searchType === 'artist' ? 'bg-[#C6A15B] text-[#0C0A08]' : 'text-[#9C9486]'}`}>Artista</button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 w-full lg:w-auto">
              <select value={selectedColecao} onChange={(e) => setSelectedColecao(e.target.value)} className="bg-[#0C0A08] border border-[#2E2820] text-xs text-[#EDE3CE] px-4 py-3 rounded-xl focus:border-[#C6A15B] transition-all">
                <option value="ALL">Todas as Edições</option>
                {colecoes.map((col) => <option key={col} value={col}>{col}</option>)}
              </select>

              <select value={selectedRaridade} onChange={(e) => setSelectedRaridade(e.target.value)} className="bg-[#0C0A08] border border-[#2E2820] text-xs text-[#EDE3CE] px-4 py-3 rounded-xl focus:border-[#C6A15B] transition-all">
                <option value="ALL">Todas as Raridades</option>
                {raridades.map((rar) => <option key={rar} value={rar}>{rar}</option>)}
              </select>

              {/* Filtro de Preço tipado corretamente (sem 'any') */}
              <select 
                value={sortOrder} 
                onChange={(e) => setSortOrder(e.target.value as 'default' | 'asc' | 'desc')} 
                className="bg-[#0C0A08] border border-[#2E2820] text-xs text-[#EDE3CE] px-4 py-3 rounded-xl focus:border-[#C6A15B] transition-all"
              >
                <option value="default">Preço: Padrão</option>
                <option value="asc">Menor Preço</option>
                <option value="desc">Maior Preço</option>
              </select>
            </div>
          </div>

          <div className="relative">
            <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Buscar..." className="w-full bg-[#0C0A08] border border-[#2E2820] px-4 py-3.5 rounded-xl text-sm text-[#EDE3CE] focus:border-[#C6A15B]" />
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-[#2E2820]/60 text-xs text-[#9C9486]">
            <span>Encontradas: <strong className="text-[#C6A15B]">{filteredAndSortedCards.length}</strong></span>
            {(search || selectedColecao !== 'ALL' || selectedRaridade !== 'ALL' || sortOrder !== 'default') && (
              <button onClick={() => { setSearch(''); setSelectedColecao('ALL'); setSelectedRaridade('ALL'); setSortOrder('default'); }} className="text-[#C6A15B] hover:underline">Limpar filtros</button>
            )}
          </div>
        </div>

        {filteredAndSortedCards.length === 0 ? (
          <div className="text-center py-20 bg-[#171310] border border-[#2E2820] rounded-2xl">
            <p className="text-base text-[#EDE3CE]">Nenhuma carta encontrada.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-6">
            {filteredAndSortedCards.map((carta) => <ProductCard key={carta.id} {...carta} />)}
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