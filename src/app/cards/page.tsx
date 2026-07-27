"use client";

import React, { useState, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useCart } from '../../context/CartContext';
import { ALL_PRODUCTS } from '../../data/products';
import ProductCard from '../../components/ProductCard'; // Importando o componente padrão

function CartasContent() {
  const searchParams = useSearchParams();
  const setParam = searchParams.get('set');

  const [search, setSearch] = useState("");
  const [searchType, setSearchType] = useState<'name' | 'artist'>('name');

  const collectionDisplayName = setParam ? decodeURIComponent(setParam) : "";

  const filteredCards = ALL_PRODUCTS.filter((carta) => {
    // Mantém a regra de só mostrar ativos
    if (carta.isActive === false) return false;

    // Filtro por Coleção
    if (setParam) {
      const cardColecao = (carta.colecao || "").toLowerCase().trim();
      const targetName = decodeURIComponent(setParam).toLowerCase().trim();
      if (!cardColecao.includes(targetName) && !targetName.includes(cardColecao)) return false;
    }

    // Filtro por Texto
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
        </div>

        {/* Filtros e Busca */}
        <div className="bg-[#171310] border border-[#2E2820] p-4 sm:p-8 rounded-xl shadow-xl mb-8 space-y-4 relative">
          <input 
            type="text" 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Buscar por nome, número ou artista..."
            className="w-full bg-[#0C0A08] border border-[#2E2820] px-5 py-4 rounded-lg text-sm text-[#EDE3CE] focus:outline-none focus:border-[#C6A15B] placeholder-[#9C9486] transition-all"
          />
        </div>

        {/* Grid de Cartas - Agora usando o ProductCard padrão */}
        {filteredCards.length === 0 ? (
          <div className="text-center py-20 text-[#9C9486]">Nenhuma carta encontrada.</div>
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