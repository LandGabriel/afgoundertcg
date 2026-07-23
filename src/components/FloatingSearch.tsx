"use client";

import React from 'react';
import { useCart } from '../context/CartContext';

export default function FloatingSearch() {
  /* STREAMING_CHUNK:Rendering floating cart button with hydration-safe badge... */
  const { setIsOpen, cart, isLoaded } = useCart();

  return (
    <button
      onClick={() => setIsOpen(true)}
      className="fixed bottom-6 right-6 bg-[#171310] text-[#C6A15B] px-6 py-4 rounded-full shadow-2xl flex items-center gap-3 hover:scale-105 transition-all z-50 font-bold border border-[#8A6B34] hover:border-[#C6A15B] hover:bg-[#0C0A08] cursor-pointer"
      style={{ fontFamily: 'Cinzel, serif' }}
    >
      <svg 
        xmlns="http://www.w3.org/2000/svg" 
        width="20" 
        height="20" 
        viewBox="0 0 24 24" 
        fill="none" 
        stroke="currentColor" 
        strokeWidth="2" 
        strokeLinecap="round" 
        strokeLinejoin="round"
      >
        <circle cx="9" cy="21" r="1" />
        <circle cx="20" cy="21" r="1" />
        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
      </svg>
      <span className="tracking-widest text-xs">CARRINHO</span>
      {isLoaded && cart && cart.length > 0 && (
        <span className="bg-[#C6A15B] text-[#0C0A08] w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold animate-pulse font-mono">
          {cart.length}
        </span>
      )}
    </button>
  );
}