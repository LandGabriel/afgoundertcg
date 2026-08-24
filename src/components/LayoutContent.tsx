'use client';

import { usePathname } from 'next/navigation';
import Navbar from './Navbar';
import Footer from './Footer';
import CartSidebar from './CartSidebar';
import FloatingSearch from './FloatingSearch';

export default function LayoutContent({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isLinksPage = pathname === '/links';
  const isStudio = pathname?.startsWith('/studio');

  if (isLinksPage || isStudio) {
    return <>{children}</>;
  }

  return (
    <>
      <Navbar />
      {children}
      <CartSidebar />
      <FloatingSearch />
      <Footer />
    </>
  );
}