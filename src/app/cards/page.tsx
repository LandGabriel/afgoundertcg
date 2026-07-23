"use client";

import { useState, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useCart } from '../../context/CartContext';
import { ALL_PRODUCTS } from '../../data/products';

function CartasContent() {
  const searchParams = useSearchParams();
  const setParam = searchParams.get('set');

  const [search, setSearch] = useState("");
  const [searchType, setSearchType] = useState<'name' | 'artist'>('name');
  const { addToCart } = useCart();

  const collectionDisplayName = setParam ? decodeURIComponent(setParam) : "";

  const filteredCards = ALL_PRODUCTS.filter((carta) => {
    if (setParam) {
      const cardColecao = (carta.colecao || "").toLowerCase().trim();
      const targetName = decodeURIComponent(setParam).toLowerCase().trim();

      const matchesCollection = 
        cardColecao.includes(targetName) || 
        targetName.includes(cardColecao);

      if (!matchesCollection) {
        return false;
      }
    }

    const query = search.toLowerCase().trim();
    if (!query) return true;
    
    if (searchType === 'name') {
      return carta.title.toLowerCase().includes(query) || (carta.numero && carta.numero.includes(query));
    } else {
      return carta.artista?.toLowerCase().includes(query);
    }
  });

  const getConditionColor = (cond?: string) => {
    switch (cond) {
      case 'NM': return 'bg-[#C6A15B] text-[#0C0A08] border-[#E6C67C] shadow-md font-bold';
      case 'LP/SP': return 'bg-[#1E3A8A] text-blue-200 border-blue-500 shadow-sm';
      case 'MP': return 'bg-[#78350F] text-amber-200 border-amber-500 shadow-sm';
      case 'HP': return 'bg-[#7F1D1D] text-[#F6DBD8] border-[#9E2B25] shadow-sm';
      default: return 'bg-[#2E2820] text-[#EDE3CE] border-[#8A6B34]';
    }
  };

  return (
    <main className="min-h-screen bg-[#0C0A08] text-[#EDE3CE]">
      <div className="pt-36 sm:pt-48 pb-24 max-w-7xl mx-auto px-4 sm:px-10">
        
        {/* Hero Section */}
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-3">
          <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#C6A15B]">AG FOUNDER TCG · SINGLES & ACERVO</span>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-wider text-[#EDE3CE]" style={{ fontFamily: 'Cinzel, serif' }}>
            O Acervo Definitivo
          </h1>
          <p className="text-xs sm:text-base text-[#9C9486] max-w-xl mx-auto">
            Explore nossa curadoria de cartas avulsas com fotos reais e graduação rigorosa.
          </p>
        </div>

        {/* Indicador de Filtro Ativo por Coleção */}
        {setParam && (
          <div className="bg-[#171310] border border-[#8A6B34] p-3 sm:p-4 rounded-xl mb-6 flex items-center justify-between shadow-lg">
            <div className="flex items-center gap-2 sm:gap-3">
              <span className="w-2 h-2 bg-[#C6A15B] rotate-45"></span>
              <span className="text-[11px] sm:text-xs font-bold text-[#EDE3CE] uppercase tracking-wider">
                Filtrando: <span className="text-[#C6A15B] font-mono">{collectionDisplayName}</span>
              </span>
            </div>
            <Link 
              href="/cards" 
              className="text-[9px] sm:text-[10px] uppercase font-bold text-[#9C9486] hover:text-[#EDE3CE] border border-[#2E2820] px-2.5 py-1.5 rounded bg-[#0C0A08] transition-colors"
            >
              Limpar ✕
            </Link>
          </div>
        )}

        {/* Filtros e Busca */}
        <div className="bg-[#171310] border border-[#2E2820] p-4 sm:p-8 rounded-xl shadow-xl mb-8 sm:mb-12 space-y-4 sm:space-y-6 relative">
          <div className="absolute top-2 left-2 w-2 h-2 border-t border-l border-[#8A6B34]"></div>
          <div className="absolute bottom-2 right-2 w-2 h-2 border-b border-r border-[#8A6B34]"></div>

          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center bg-[#0C0A08] p-1 rounded-lg border border-[#2E2820] w-full md:w-auto">
              <button 
                onClick={() => setSearchType('name')}
                className={`flex-1 md:flex-none px-4 sm:px-6 py-2 rounded text-[11px] sm:text-xs uppercase font-bold tracking-wider transition-all cursor-pointer ${searchType === 'name' ? 'bg-[#C6A15B] text-[#0C0A08] shadow-md' : 'text-[#9C9486] hover:text-[#EDE3CE]'}`}
              >
                Nome / Número
              </button>
              <button 
                onClick={() => setSearchType('artist')}
                className={`flex-1 md:flex-none px-4 sm:px-6 py-2 rounded text-[11px] sm:text-xs uppercase font-bold tracking-wider transition-all cursor-pointer ${searchType === 'artist' ? 'bg-[#C6A15B] text-[#0C0A08] shadow-md' : 'text-[#9C9486] hover:text-[#EDE3CE]'}`}
              >
                Artista
              </button>
            </div>
            
            <Link href="/sets" className="w-full md:w-auto text-center bg-[#0C0A08] hover:bg-[#2E2820] border border-[#8A6B34] text-[#C6A15B] font-bold text-[11px] sm:text-xs rounded px-6 py-3 uppercase tracking-[0.2em] transition-all shadow-sm">
              Filtrar por Coleção
            </Link>
          </div>

          <input 
            type="text" 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={searchType === 'name' ? "Buscar por nome ou número (ex: 205/165)..." : "Buscar por nome do artista..."}
            className="w-full bg-[#0C0A08] border border-[#2E2820] px-4 sm:px-5 py-3 sm:py-4 rounded-lg text-xs sm:text-sm text-[#EDE3CE] focus:outline-none focus:border-[#C6A15B] placeholder-[#9C9486] transition-all font-medium"
          />
        </div>

        {/* Grid de Cartas */}
        {filteredCards.length === 0 ? (
          <div className="text-center py-20 bg-[#171310] border border-[#2E2820] rounded-xl space-y-3">
            <span className="text-3xl">🔍</span>
            <p className="text-sm text-[#EDE3CE] font-bold" style={{ fontFamily: 'Cinzel, serif' }}>Nenhuma carta encontrada</p>
            <p className="text-xs text-[#9C9486]">Tente buscar por outro termo ou limpe os filtros aplicados.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-6">
            {filteredCards.map((carta) => {
              const isOutOfStock = carta.quantidade === 0;
              return (
                <div key={carta.id} className={`bg-[#171310] border border-[#2E2820] rounded-xl overflow-hidden shadow-xl hover:border-[#8A6B34] transition-all duration-300 flex flex-col h-full ${isOutOfStock ? 'opacity-60' : ''}`}>
                  <div className="aspect-[63/88] relative p-2 sm:p-3 bg-[#0C0A08] flex items-center justify-center border-b border-[#2E2820]">
                    {carta.condicao && (
                      <div className={`absolute top-2 left-2 px-1.5 py-0.5 rounded text-[9px] sm:text-[10px] uppercase z-10 border ${getConditionColor(carta.condicao)}`}>
                        {carta.condicao}
                      </div>
                    )}
                    <img src={carta.imageUrl} alt={carta.title} className="w-full h-full object-contain rounded" />
                  </div>

                  <div className="p-3 sm:p-4 flex flex-col flex-1 justify-between space-y-2 sm:space-y-3">
                    <div className="space-y-0.5 sm:space-y-1">
                      <h3 className="font-bold text-xs sm:text-sm text-[#EDE3CE] truncate" style={{ fontFamily: 'Cinzel, serif' }}>{carta.title}</h3>
                      <p className="text-[9px] sm:text-[10px] text-[#8A6B34] font-mono tracking-wider">{carta.colecao || '---'} • {carta.numero || '---'}</p>
                      <p className="text-[9px] sm:text-[10px] text-[#9C9486] italic">{carta.artista || '---'}</p>
                      <p className="text-[9px] sm:text-[10px] text-[#9C9486] font-medium pt-0.5">
                        Idioma: <span className="text-[#EDE3CE]">{carta.idioma || '---'}</span>
                      </p>
                    </div>

                    <div className="pt-2 border-t border-[#2E2820] space-y-1.5 sm:space-y-2">
                      <div>
                        {isOutOfStock ? (
                          <span className="text-[9px] sm:text-[10px] font-bold text-[#9E2B25] uppercase tracking-wider">Esgotado</span>
                        ) : carta.quantidade <= 3 ? (
                          <span className="text-[9px] sm:text-[10px] font-bold text-[#E6C67C] uppercase tracking-wider">⚠️ Últimas {carta.quantidade} un.</span>
                        ) : (
                          <span className="text-[9px] sm:text-[10px] font-bold text-[#9C9486] uppercase tracking-wider">Estoque ({carta.quantidade})</span>
                        )}
                      </div>

                      <p className="text-sm sm:text-base font-bold text-[#C6A15B] tracking-wide">{carta.price}</p>
                      
                      <button 
                        disabled={isOutOfStock}
                        onClick={() => addToCart({ id: carta.id, title: carta.title, price: carta.price })}
                        className={`w-full py-2 rounded text-[10px] sm:text-xs font-bold uppercase tracking-[0.15em] transition-all cursor-pointer shadow-sm ${
                          isOutOfStock 
                          ? 'bg-[#2E2820] text-[#9C9486] cursor-not-allowed' 
                          : 'bg-[#C6A15B] hover:bg-[#E6C67C] text-[#0C0A08]'
                        }`}
                      >
                        {isOutOfStock ? 'Indisponível' : 'Adicionar'}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
}

export default function Cartas() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#0C0A08] text-[#EDE3CE] flex items-center justify-center pt-36 text-xs uppercase tracking-[0.2em]">Carregando acervo...</div>}>
      <CartasContent />
    </Suspense>
  );
}