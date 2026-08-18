"use client";

import React, { useState } from 'react';
import { useCart } from '../context/CartContext';

interface ProductCardProps {
  id: number;
  title: string;
  price: string;
  status: 'Em Estoque' | 'Encomenda';
  imageUrl: string;
  secondaryImageUrl?: string; 
  quantidade: number;
  condicao?: string;
  raridade?: string;
  numero?: string;
  colecao?: string;
  idioma?: string;
  artista?: string;
  type?: 'single' | 'combo'; 
  comboItems?: string[]; 
}

export default function ProductCard({ id, title, price, imageUrl, quantidade, condicao, raridade, numero, colecao, idioma, artista, type = 'single', comboItems }: ProductCardProps) {
  const { addToCart } = useCart();
  const [isExpanded, setIsExpanded] = useState(false);
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);
  const isOutOfStock = quantidade === 0;

  // Função auxiliar para retornar a URL da bandeira correta
  const getFlagUrl = (lang?: string) => {
    switch (lang) {
      case 'Inglês': return 'https://flagcdn.com/w20/us.png';
      case 'Japonês': return 'https://flagcdn.com/w20/jp.png';
      case 'Português': return 'https://flagcdn.com/w20/br.png';
      default: return '';
    }
  };

  const getConditionColor = (cond?: string) => {
    switch (cond) {
      case 'NM': return 'bg-[#C6A15B] text-[#0C0A08] border-[#E6C67C] font-bold';
      case 'LP/SP': return 'bg-[#1E3A8A] text-blue-200 border-blue-500';
      case 'MP': return 'bg-[#78350F] text-amber-200 border-amber-500';
      case 'HP': return 'bg-[#7F1D1D] text-[#F6DBD8] border-[#9E2B25]';
      default: return 'bg-[#2E2820] text-[#EDE3CE] border-[#8A6B34]';
    }
  };

  const getRarityColor = (rar?: string) => {
    switch (rar) {
      case 'Secreta': return 'bg-[#9333EA] text-white border-[#C084FC]';
      case 'Ultra Rara': return 'bg-[#C6A15B] text-[#0C0A08] border-[#E6C67C]';
      case 'Ilustração Rara': return 'bg-[#0D9488] text-white border-[#2DD4BF]';
      default: return 'bg-[#171310] text-[#9C9486] border-[#2E2820]';
    }
  };

  return (
    <>
      <div className={`bg-[#171310] border border-[#2E2820] rounded-xl shadow-xl transition-all duration-300 flex flex-col h-full overflow-hidden hover:border-[#8A6B34] ${isOutOfStock ? 'opacity-60' : ''}`}>
        
        {/* Área de Imagem */}
        <div 
          className="aspect-square relative p-2 bg-[#0C0A08] flex items-center justify-center shrink-0 border-b border-[#2E2820] cursor-zoom-in"
          onClick={() => setIsQuickViewOpen(true)}
        >
          {type === 'combo' && (
             <div className="absolute top-2 left-2 px-2 py-0.5 rounded text-[9px] font-bold uppercase bg-[#C6A15B] text-[#0C0A08] z-10">COMBO</div>
          )}
          
          {condicao && <div className={`absolute top-2 left-2 px-1.5 py-0.5 rounded text-[9px] uppercase z-10 border ${getConditionColor(condicao)}`}>{condicao}</div>}
          {raridade && <div className={`absolute top-2 right-2 px-1.5 py-0.5 rounded text-[9px] uppercase z-10 border ${getRarityColor(raridade)}`}>{raridade}</div>}
          
          <img src={imageUrl} alt={title} className="w-full h-full object-contain rounded" />
        </div>
        
        {/* Informações da Carta */}
        <div className="p-4 flex flex-col flex-1 justify-between space-y-3">
          <div>
            <h3 className="font-bold text-sm text-[#EDE3CE] line-clamp-2" style={{ fontFamily: 'Cinzel, serif' }}>{title}</h3>
            
            {/* Bloco de Informações */}
            <div className="mt-2 space-y-0.5">
               {colecao && <p className="text-[10px] text-[#C6A15B] font-bold uppercase tracking-wide">{colecao}</p>}
               {numero && <p className="text-[10px] text-[#8A6B34] font-mono tracking-wider">{numero}</p>}
               {artista && <p className="text-[10px] text-[#9C9486] italic">{artista}</p>}
               
               {/* Idioma com Bandeira Real */}
               {idioma && (
                 <p className="text-[10px] text-[#9C9486] flex items-center gap-1.5">
                   Idioma: 
                   <span className="text-[#EDE3CE] inline-flex items-center gap-1.5">
                     {getFlagUrl(idioma) && (
                       <img 
                         src={getFlagUrl(idioma)} 
                         alt={idioma} 
                         className="w-4 h-3 object-cover rounded-sm shadow-sm inline-block"
                       />
                     )}
                     {idioma}
                   </span>
                 </p>
               )}

               {raridade && <p className="text-[10px] text-[#9C9486]">Raridade: <span className="text-[#EDE3CE]">{raridade}</span></p>}
               
               {/* Exibição da Quantidade em Estoque */}
               <p className="text-[10px] text-[#9C9486] pt-1">
                 Estoque: <span className={`font-semibold ${quantidade > 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                   {quantidade > 0 ? `${quantidade} un.` : 'Esgotado'}
                 </span>
               </p>
            </div>

            {/* Expansão de Combo */}
            {type === 'combo' && (
              <button 
                onClick={() => setIsExpanded(!isExpanded)}
                className="text-[10px] text-[#C6A15B] mt-2 font-bold uppercase tracking-widest underline hover:text-[#E6C67C] cursor-pointer"
              >
                {isExpanded ? '▲ Ocultar conteúdo' : '▼ Ver conteúdo do combo'}
              </button>
            )}

            {isExpanded && comboItems && (
              <ul className="mt-2 space-y-1 animate-fadeIn bg-[#0C0A08] p-2 rounded border border-[#2E2820]">
                {comboItems.map((item, idx) => (
                  <li key={idx} className="text-[9px] text-[#9C9486]">• {item}</li>
                ))}
              </ul>
            )}
          </div>
          
          <div className="pt-3 border-t border-[#2E2820]">
            <p className="text-lg font-bold text-[#C6A15B] tracking-wide">{price}</p>
            <button 
              disabled={isOutOfStock}
              onClick={() => addToCart({ id, title, price })}
              className={`w-full py-2 mt-2 rounded-lg text-xs font-bold uppercase ${isOutOfStock ? 'bg-[#2E2820] text-[#9C9486]' : 'bg-[#C6A15B] hover:bg-[#E6C67C] text-[#0C0A08]'}`}
            >
              {isOutOfStock ? 'Indisponível' : 'Adicionar'}
            </button>
          </div>
        </div>
      </div>

      {/* Modal de Zoom */}
      {isQuickViewOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0C0A08]/90 backdrop-blur-md animate-fadeIn" onClick={() => setIsQuickViewOpen(false)}>
          <div className="bg-[#171310] border border-[#8A6B34] p-6 rounded-2xl max-w-sm w-full shadow-2xl relative" onClick={e => e.stopPropagation()}>
            <button className="absolute top-4 right-4 text-[#9C9486] hover:text-white" onClick={() => setIsQuickViewOpen(false)}>✕</button>
            <img src={imageUrl} alt={title} className="w-full h-auto object-contain rounded-lg" />
            <div className="mt-6 text-center border-t border-[#2E2820] pt-4">
              <h2 className="text-xl font-bold text-[#EDE3CE]" style={{ fontFamily: 'Cinzel, serif' }}>{title}</h2>
              <p className="text-[#C6A15B] font-bold text-lg mt-1">{price}</p>
              <p className="text-xs text-[#9C9486] mt-1">Disponíveis: {quantidade} un.</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}