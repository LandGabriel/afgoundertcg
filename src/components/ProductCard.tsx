"use client";

import React from 'react';
import { useCart } from '../context/CartContext';

interface ProductCardProps {
  id: number;
  title: string;
  price: string;
  status: 'Em Estoque' | 'Encomenda';
  imageUrl: string;
  quantidade: number;
  condicao?: string;
  idioma?: string;
}

export default function ProductCard({ id, title, price, status, imageUrl, quantidade, condicao, idioma }: ProductCardProps) {
  const { addToCart } = useCart();
  const isOutOfStock = quantidade === 0;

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
    <div className={`bg-[#171310] border border-[#2E2820] rounded-xl shadow-xl transition-all duration-300 flex flex-col h-full overflow-hidden hover:border-[#8A6B34] ${isOutOfStock ? 'opacity-60' : ''}`}>
      
      {/* Imagem do Produto */}
      <div className="aspect-square relative p-2 sm:p-4 bg-[#0C0A08] flex items-center justify-center flex-shrink-0 border-b border-[#2E2820]">
        {condicao && (
          <div className={`absolute top-2 left-2 px-1.5 py-0.5 rounded text-[9px] sm:text-[10px] uppercase z-10 border ${getConditionColor(condicao)}`}>
            {condicao}
          </div>
        )}
        <img src={imageUrl} alt={title} className="w-full h-full object-contain rounded" />
      </div>
      
      {/* Informações */}
      <div className="p-3 sm:p-4 flex flex-col flex-1 justify-between space-y-2 sm:space-y-3">
        <div className="space-y-1">
          <div className="flex justify-between items-center mb-1">
            <span className={`text-[9px] sm:text-[10px] font-bold uppercase tracking-widest ${status === 'Em Estoque' ? 'text-[#C6A15B]' : 'text-[#9C9486]'}`}>
              {status}
            </span>
          </div>
          
          <h3 className="font-bold text-xs sm:text-sm text-[#EDE3CE] line-clamp-2 leading-snug" style={{ fontFamily: 'Cinzel, serif' }}>
            {title}
          </h3>

          {idioma && (
            <p className="text-[9px] sm:text-[10px] text-[#9C9486] font-medium pt-0.5">
              Idioma: <span className="text-[#EDE3CE]">{idioma}</span>
            </p>
          )}
        </div>
        
        <div className="space-y-2 pt-2 border-t border-[#2E2820]">
          {/* Controle de Estoque */}
          <div>
            {isOutOfStock ? (
              <span className="text-[9px] sm:text-[10px] font-bold text-[#9E2B25] uppercase tracking-wider">Esgotado</span>
            ) : quantidade <= 3 ? (
              <span className="text-[9px] sm:text-[10px] font-bold text-[#E6C67C] uppercase tracking-wider">⚠️ Últimas {quantidade} un.</span>
            ) : (
              <span className="text-[9px] sm:text-[10px] font-bold text-[#9C9486] uppercase tracking-wider">Estoque ({quantidade})</span>
            )}
          </div>

          <p className="text-sm sm:text-lg font-bold text-[#C6A15B] tracking-wide">{price}</p>
          
          <button 
            disabled={isOutOfStock}
            onClick={() => addToCart({ id, title, price })}
            className={`w-full py-2 rounded-lg text-[10px] sm:text-xs font-bold uppercase tracking-[0.15em] transition-all cursor-pointer shadow-sm ${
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
}