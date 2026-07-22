import type { Metadata } from "next";
import { CartProvider } from '../context/CartContext';
import FloatingSearch from '../components/FloatingSearch';
import CartSidebar from '../components/CartSidebar'; 
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import './globals.css';

export const metadata: Metadata = {
  title: "AG Founder TCG",
  description: "Curadoria, cartas originais e entrega rápida para todo Brasil.",
  icons: {
    icon: '/icon.png', 
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body>
        <CartProvider>
          {/* Menu superior fixo em todo o site */}
          <Navbar />
          
          {/* Conteúdo dinâmico de cada página */}
          {children}
          
          {/* Sidebar lateral do Carrinho - Renderizada globalmente para abrir/fechar */}
          <CartSidebar />
          
          {/* Botão flutuante fixo de CARRINHO em todas as páginas */}
          <FloatingSearch />
          
          {/* Rodapé fixo em todo o site */}
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}