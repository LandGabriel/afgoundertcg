"use client";
import { createContext, useContext, useState, ReactNode } from 'react';

// Definimos o que é um produto e o que é o contexto
interface CartItem {
  id: number;
  cartId: number;
  title: string;
  price: string;
}

interface CartContextType {
  cart: CartItem[];
  addToCart: (product: Omit<CartItem, 'cartId'>) => void;
  removeFromCart: (cartId: number) => void;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  
  // ADICIONE ISSO AQUI:
  console.log("CartProvider carregou!");

  const addToCart = (product: Omit<CartItem, 'cartId'>) => {
    console.log("addToCart executou! Novo estado isOpen: true");
    setCart([...cart, { ...product, cartId: Date.now() }]);
    setIsOpen(true);
  };

  const removeFromCart = (cartId: number) => {
    setCart(cart.filter(item => item.cartId !== cartId));
  };

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, isOpen, setIsOpen }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart deve ser usado dentro de um CartProvider");
  return context;
};