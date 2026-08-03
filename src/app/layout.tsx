import type { Metadata } from "next";
import { CartProvider } from '../context/CartContext';
import LayoutContent from '../components/LayoutContent';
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
          <LayoutContent>
            {children}
          </LayoutContent>
        </CartProvider>
      </body>
    </html>
  );
}