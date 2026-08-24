"use client";

import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { urlFor } from '../sanity/lib/image';

interface ProductCardProps {
  id: string | number;
  title: string;
  price: string | number;
  quantidade?: number;
  colecao?: string;
  numero?: string;
  raridade?: string;
  condicao?: string;
  idioma?: string;
  artista?: string;
  imageUrl?: string | Record<string, unknown> | null;
  status?: 'Em Estoque' | 'Encomenda';
}

export default function ProductCard({
  id,
  title,
  price,
  quantidade = 1,
  colecao,
  numero,
  raridade,
  condicao,
  idioma,
  artista,
  imageUrl,
  status = 'Em Estoque'
}: ProductCardProps) {
  const { addToCart } = useCart();
  const [isZoomed, setIsZoomed] = useState(false);

  // Resolução inteligente da imagem (Sanity Cloud ou URL local)
  let imageSrc = '';
  if (imageUrl) {
    if (typeof imageUrl === 'string') {
      imageSrc = imageUrl;
    } else {
      try {
        imageSrc = urlFor(imageUrl).url();
      } catch (e) {
        console.error("Erro ao gerar URL da imagem", e);
      }
    }
  }

  // Estilo de fundo suave e elegante para cada tipo de raridade no topo
  const getRarityBadgeStyle = (rarityValue?: string) => {
    if (!rarityValue) return 'bg-[#171310] text-[#9C9486] border-[#2E2820]';
    const r = rarityValue.toLowerCase();
    if (r.includes('especial') || r.includes('special') || r.includes('secreta')) {
      return 'bg-[#C6A15B]/15 text-[#E6C67C] border-[#C6A15B]/30'; // Dourado suave
    }
    if (r.includes('ultra') || r.includes('holográfica') || r.includes('holografica')) {
      return 'bg-purple-950/30 text-purple-300 border-purple-800/40'; // Roxo suave
    }
    if (r.includes('rara') || r.includes('rare')) {
      return 'bg-blue-950/30 text-blue-300 border-blue-800/40'; // Azul suave
    }
    return 'bg-[#171310] text-[#9C9486] border-[#2E2820]';
  };

  // Função auxiliar para retornar a URL da bandeira real via flagcdn
  const getFlagUrl = (lang?: string) => {
    if (!lang) return '';
    const l = lang.toLowerCase();
    if (l.includes('inglês') || l.includes('ingles') || l.includes('english') || l.includes('us') || l.includes('en')) {
      return 'https://flagcdn.com/w20/us.png';
    }
    if (l.includes('japonês') || l.includes('japones') || l.includes('japanese') || l.includes('jp') || l.includes('ja')) {
      return 'https://flagcdn.com/w20/jp.png';
    }
    if (l.includes('português') || l.includes('portugues') || l.includes('portuguese') || l.includes('br') || l.includes('pt')) {
      return 'https://flagcdn.com/w20/br.png';
    }
    return '';
  };

  // Formatação automática do preço (se digitar só número, converte para R$)
  const formattedPrice = (() => {
    if (!price && price !== 0) return 'R$ 0,00';
    const strVal = String(price).trim();
    if (strVal.toUpperCase().includes('R$')) return strVal;
    
    const numeric = strVal.replace(/[^\d,.-]/g, '').replace(',', '.');
    const num = parseFloat(numeric);
    if (!isNaN(num)) {
      return num.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
    }
    return `R$ ${strVal}`;
  })();

  const stockQty = quantidade ?? 1;
  
  // Estoque: 1 unidade = Vermelho | Mais de 1 = Verde
  const stockColorClass = stockQty === 1 ? 'text-red-400 font-semibold' : 'text-emerald-400';

  return (
    <>
      <div className="bg-[#171310] border border-[#2E2820] rounded-xl p-4 flex flex-col justify-between group hover:border-[#C6A15B]/50 transition-all duration-300 shadow-lg">
        
        {/* Informações superiores / Badges com fundo leve */}
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[10px] font-bold bg-[#0C0A08] text-[#C6A15B] border border-[#2E2820] px-2.5 py-1 rounded shrink-0 shadow-xs">
              {condicao || 'NM'}
            </span>
            {raridade && (
              <span className={`text-[9px] font-bold uppercase tracking-tight px-2.5 py-1 rounded border max-w-[150px] text-right leading-tight break-words ${getRarityBadgeStyle(raridade)}`}>
                {raridade}
              </span>
            )}
          </div>

          {/* Imagem da Carta com Zoom ao clicar */}
          <div 
            onClick={() => imageSrc && setIsZoomed(true)}
            className="relative aspect-3/4 w-full bg-[#0C0A08] rounded-lg overflow-hidden border border-[#2E2820]/60 flex items-center justify-center my-2 cursor-pointer group/img"
            title="Clique para ampliar"
          >
            {imageSrc ? (
              <>
                <img 
                  src={imageSrc} 
                  alt={title} 
                  className="object-contain w-full h-full p-2 group-hover/img:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover/img:opacity-100 transition-opacity flex items-center justify-center">
                  <span className="text-[10px] bg-[#171310]/90 text-[#C6A15B] border border-[#C6A15B]/30 px-2.5 py-1 rounded-full uppercase tracking-wider font-bold shadow-md">
                    🔍 Ampliar
                  </span>
                </div>
              </>
            ) : (
              <span className="text-xs text-[#9C9486]">Sem Imagem</span>
            )}
          </div>

          {/* Título e Detalhes */}
          <div className="space-y-1.5">
            <h3 className="font-bold text-sm sm:text-base text-[#EDE3CE] line-clamp-2 leading-snug group-hover:text-[#C6A15B] transition-colors" style={{ fontFamily: 'Cinzel, serif' }}>
              {title}
            </h3>

            {colecao && (
              <p className="text-xs font-bold uppercase tracking-wider text-[#C6A15B]">
                {colecao} {numero ? `- ${numero}` : ''}
              </p>
            )}

            {artista && (
              <p className="text-xs italic text-[#9C9486]">
                {artista}
              </p>
            )}

            {/* Idioma com bandeira real do FlagCDN */}
            {idioma && (
              <p className="text-xs text-[#EDE3CE] flex items-center gap-1.5">
                <span className="text-[#9C9486]">Idioma:</span> 
                <span className="inline-flex items-center gap-1.5">
                  {getFlagUrl(idioma) && (
                    <img 
                      src={getFlagUrl(idioma)} 
                      alt={idioma} 
                      className="w-4 h-3 object-cover rounded-sm shadow-sm inline-block"
                    />
                  )}
                  <span>{idioma}</span>
                </span>
              </p>
            )}

            {raridade && (
              <p className="text-xs text-[#EDE3CE] truncate">
                <span className="text-[#9C9486]">Raridade:</span> {raridade}
              </p>
            )}

            {/* Estoque dinâmico (Vermelho para 1 un, Verde para mais) */}
            <p className={`text-xs pt-1 ${stockColorClass}`}>
              Estoque: {stockQty} un.
            </p>
          </div>
        </div>

        {/* Preço Automático & Botão */}
        <div className="mt-5 pt-3 border-t border-[#2E2820] space-y-3">
          <div className="text-lg font-bold text-[#EDE3CE] font-mono tracking-wide">
            {formattedPrice}
          </div>
          
          <button
            onClick={() => addToCart({ id, title, price: formattedPrice })}
            className="w-full bg-[#C6A15B] hover:bg-[#E6C67C] text-[#0C0A08] py-2.5 rounded-lg font-bold text-xs uppercase tracking-widest transition-all duration-300 shadow-md hover:shadow-[#C6A15B]/30 hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
          >
            ADICIONAR
          </button>
        </div>
      </div>

      {/* Modal de Zoom da Imagem */}
      {isZoomed && (
        <div 
          onClick={() => setIsZoomed(false)}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 cursor-zoom-out"
        >
          <div 
            className="relative max-w-3xl max-h-[90vh] w-full flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button 
              onClick={() => setIsZoomed(false)}
              className="absolute -top-12 right-0 text-[#EDE3CE] hover:text-[#C6A15B] text-lg font-bold bg-[#171310] border border-[#2E2820] w-10 h-10 rounded-full flex items-center justify-center shadow-xl transition-colors cursor-pointer"
              title="Fechar"
            >
              ✕
            </button>
            <img 
              src={imageSrc} 
              alt={title} 
              className="max-h-[85vh] max-w-full object-contain rounded-xl border border-[#2E2820] shadow-2xl bg-[#0C0A08]"
            />
          </div>
        </div>
      )}
    </>
  );
}