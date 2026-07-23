"use client";

import React, { useState } from 'react';
import ProductCard from '../../components/ProductCard';
import { useCart } from '../../context/CartContext';
import { SHOP_PRODUCTS } from '../../data/shop';

export default function Produtos() {
  const { setIsOpen } = useCart();
  const [selectedCategory, setSelectedCategory] = useState("Tudo");

  const categorias = ["Tudo", "Booster Box", "Boxes e coleções", "Combo de booster", "Sleeves e toploaders", "Fichários e binders"];

  const produtosFiltrados = selectedCategory === "Tudo"
    ? SHOP_PRODUCTS
    : SHOP_PRODUCTS.filter(prod => prod.category === selectedCategory);

  return (
    <main className="min-h-screen bg-[#0C0A08] text-[#EDE3CE] pt-36 sm:pt-48 pb-24 px-4 sm:px-10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-6 sm:gap-8">
        
        {/* Barra Lateral de Categorias */}
        <aside className="w-full md:w-72 flex-shrink-0">
          <div className="bg-[#171310] border border-[#2E2820] p-4 sm:p-6 rounded-xl shadow-xl sticky top-32 space-y-3 sm:space-y-4 relative">
            <div className="absolute top-2 left-2 w-2 h-2 border-t border-l border-[#8A6B34]"></div>
            <div className="absolute bottom-2 right-2 w-2 h-2 border-b border-r border-[#8A6B34]"></div>
            
            <div className="flex items-center gap-2 pb-2 sm:pb-3 border-b border-[#2E2820]">
              <span className="w-2 h-2 bg-[#C6A15B] rotate-45"></span>
              <h3 className="text-xs font-bold text-[#8A6B34] uppercase tracking-widest">Categorias</h3>
            </div>

            <ul className="flex md:flex-col overflow-x-auto md:overflow-visible gap-2 pb-2 md:pb-0 scrollbar-none">
              {categorias.map((cat, index) => (
                <li key={index} className="flex-shrink-0 md:w-full">
                  <button
                    onClick={() => setSelectedCategory(cat)}
                    className={`w-full text-left px-3 sm:px-4 py-2.5 sm:py-3 rounded text-[11px] sm:text-xs uppercase font-medium tracking-wider transition-all cursor-pointer whitespace-nowrap md:whitespace-normal ${
                      selectedCategory === cat 
                        ? 'bg-[#C6A15B] text-[#0C0A08] font-bold shadow-md' 
                        : 'text-[#9C9486] bg-[#0C0A08] md:bg-transparent hover:bg-[#2E2820]/40 hover:text-[#EDE3CE]'
                    }`}
                  >
                    {cat}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </aside>

        {/* Grid Principal */}
        <div className="flex-1 space-y-6 sm:space-y-8">
          <div className="bg-[#171310] border border-[#2E2820] p-6 sm:p-8 rounded-xl shadow-xl flex flex-col sm:flex-row justify-between items-center gap-4 relative">
            <div className="absolute top-2 left-2 w-2 h-2 border-t border-l border-[#8A6B34]"></div>
            <div className="absolute bottom-2 right-2 w-2 h-2 border-b border-r border-[#8A6B34]"></div>

            <div>
              <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#C6A15B]">AG FOUNDER TCG</span>
              <h1 className="text-2xl sm:text-3xl font-bold tracking-wider text-[#EDE3CE] mt-1" style={{ fontFamily: 'Cinzel, serif' }}>
                Catálogo de Produtos
              </h1>
            </div>

            <button 
              onClick={() => setIsOpen(true)}
              className="w-full sm:w-auto bg-[#C6A15B] hover:bg-[#E6C67C] text-[#0C0A08] px-6 py-3 rounded font-bold text-[11px] sm:text-xs uppercase tracking-[0.2em] transition-all shadow-md cursor-pointer"
            >
              Ver Carrinho
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6">
            {produtosFiltrados.map((prod) => (
              <ProductCard key={prod.id} {...prod} />
            ))}
          </div>
        </div>

      </div>
    </main>
  );
}