"use client";

import React, { createContext, useContext, useState, useEffect } from 'react';

interface CartItem {
  id: string | number;
  cartId: string;
  title: string;
  price: string;
  imageUrl?: string;
  quantidade?: number;
}

interface CartContextType {
  cart: CartItem[];
  addToCart: (item: Omit<CartItem, 'cartId'>) => void;
  removeFromCart: (cartId: string) => void;
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  isLoaded: boolean;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  // Carrega do localStorage após a montagem (evita erro de Hydration)
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem('afgounder_cart');
      if (savedCart) {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setCart(JSON.parse(savedCart));
      }
    } catch (e) {
      console.error("Erro ao carregar carrinho do localStorage", e);
    }
    setIsLoaded(true);
  }, []);

  // Salva no localStorage sempre que o carrinho mudar
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('afgounder_cart', JSON.stringify(cart));
    }
  }, [cart, isLoaded]);

  const addToCart = (item: Omit<CartItem, 'cartId'>) => {
    const cartId = `${item.id}-${Date.now()}`;
    const newItem = { ...item, cartId };
    setCart(prev => [...prev, newItem]);
    setIsOpen(true);
  };

  const removeFromCart = (cartId: string) => {
    setCart(prev => prev.filter(item => item.cartId !== cartId));
  };

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, isOpen, setIsOpen, isLoaded }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart deve ser usado dentro de um CartProvider');
  }
  return context;
}