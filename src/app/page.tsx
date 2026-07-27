import ProductCard from '../components/ProductCard';
import FloatingSearch from '../components/FloatingSearch';
import { ALL_PRODUCTS } from '../data/products';
import { SHOP_PRODUCTS } from '../data/shop';

export default function Home() {
  const destaquesCartas = ALL_PRODUCTS.filter((p) => p.destaque === true && p.isActive !== false);
  const destaquesLoja = SHOP_PRODUCTS.filter((p) => p.destaque === true && p.isActive !== false);

  return (
    <main className="min-h-screen bg-[#0C0A08] text-[#EDE3CE] pb-24">
      
      {/* Hero Section */}
      <section className="pt-48 pb-20 px-6 sm:px-10 text-center relative overflow-hidden bg-[#0C0A08]">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#C6A15B]/5 rounded-full blur-3xl pointer-events-none"></div>
        
        <div className="max-w-4xl mx-auto space-y-6 relative z-10">
          <div className="inline-flex items-center justify-center gap-3">
            <span className="w-8 h-px bg-[#8A6B34]"></span>
            <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#C6A15B]">AG FOUNDER TCG · CURADORIA EXCLUSIVA</span>
            <span className="w-8 h-px bg-[#8A6B34]"></span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-bold tracking-wider text-[#EDE3CE] leading-tight" style={{ fontFamily: 'Cinzel, serif' }}>
            A raridade que você busca,<br /> <span className="text-[#C6A15B]">disponível agora.</span>
          </h1>

          <p className="text-sm sm:text-base text-[#9C9486] max-w-2xl mx-auto leading-relaxed">
            Curadoria premium de cartas e produtos Pokémon a pronta entrega. <br className="hidden md:block"/>
            Sem esperas internacionais, direto para a sua coleção.
          </p>
        </div>
      </section>

      {/* Cartas em Destaque */}
      <section className="max-w-7xl mx-auto px-6 sm:px-10 py-12 bg-[#0C0A08]">
        <div className="flex items-center justify-between mb-8 pb-4 border-b border-[#2E2820]">
          <h2 className="text-xl sm:text-2xl font-bold tracking-wider text-[#EDE3CE] uppercase" style={{ fontFamily: 'Cinzel, serif' }}>
            Cartas em Destaque
          </h2>
          <span className="text-xs uppercase tracking-[0.2em] text-[#8A6B34]">Singles Raras</span>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {destaquesCartas.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>
      </section>

      {/* Produtos da Loja */}
      <section className="max-w-7xl mx-auto px-6 sm:px-10 py-12 bg-[#0C0A08]">
        <div className="flex items-center justify-between mb-8 pb-4 border-b border-[#2E2820]">
          <h2 className="text-xl sm:text-2xl font-bold tracking-wider text-[#EDE3CE] uppercase" style={{ fontFamily: 'Cinzel, serif' }}>
            Produtos da Loja
          </h2>
          <span className="text-xs uppercase tracking-[0.2em] text-[#8A6B34]">Selados & Acessórios</span>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {destaquesLoja.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>
      </section>
      
      <FloatingSearch />
    </main>
  );
}