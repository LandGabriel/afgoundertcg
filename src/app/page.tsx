import React from 'react';
import Link from 'next/link';
import { client } from '../sanity/lib/client';
import ProductCard from '../components/ProductCard';

type SanityImage = {
  _type?: 'image';
  asset?: {
    _ref?: string;
    _url?: string;
  };
} | string;

interface Product {
  id: string;
  title: string;
  price: string;
  quantidade: number;
  colecao?: string;
  numero?: string;
  raridade?: string;
  condicao?: string;
  idioma?: string;
  artista?: string;
  destaque?: boolean;
  isActive?: boolean;
  order?: number;
  type?: string;
  comboItems?: string[];
  imageUrl: SanityImage;
  status?: 'Em Estoque' | 'Encomenda';
}

async function getFeaturedProducts(): Promise<Product[]> {
  const query = `*[_type == "product" && isActive == true && destaque == true][0...8]{
    "id": _id,
    title,
    price,
    quantidade,
    colecao,
    numero,
    raridade,
    condicao,
    idioma,
    artista,
    destaque,
    isActive,
    order,
    type,
    comboItems,
    imageUrl,
    status
  }`;
  
  const products = await client.fetch(query, {}, { cache: 'no-store' });
  return products;
}

export default async function Home() {
  const featuredProducts = await getFeaturedProducts();

  const auctionServices = [
    { title: 'Leilões', desc: 'Em breve, teremos dias exclusivos para leilão ao vivo no grupo do WhatsApp, com cartas selecionadas e procedência garantida.' },
    { title: 'Pagamentos', desc: 'Vencimento sempre às sextas-feiras. PIX ou cartão (taxa da plataforma Infinity) — comprovante enviado pela plataforma.' },
    { title: 'Envios & Frete', desc: 'Envios às quintas via SEDEX ou PAC, sempre com seguro. R$15 OFF a partir de R$300/mês.' },
    { title: 'Processo', desc: 'Correlação dos arremates em até 48h após os leilões. Permitido acumular cartas pra economizar no frete.' },
    { title: 'Anúncios no grupo', desc: 'No grupo, somente anúncios e links criados pela plataforma, na loja. Não é permitida a venda de produtos lacrados.' },
    { title: 'Links & Divulgações', desc: 'Proibida a divulgação de links de outros grupos. Comunidade segura, respeitosa e transparente.' }
  ];

  return (
    <main className="min-h-screen bg-[#0C0A08] text-[#EDE3CE] selection:bg-[#C6A15B] selection:text-[#0C0A08]">
      
      {/* 1. HERO SECTION */}
      <section className="relative pt-40 pb-24 sm:pt-48 sm:pb-32 px-4 sm:px-10 overflow-hidden border-b border-[#2E2820]">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-150 h-87.5 bg-[#C6A15B]/10 blur-[120px] rounded-full pointer-events-none"></div>

        <div className="max-w-5xl mx-auto text-center space-y-6 relative z-10">
          <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.4em] text-[#C6A15B] bg-[#171310] border border-[#2E2820] px-4 py-1.5 rounded-full shadow-lg">
            AG FOUNDER TCG · CURADORIA EXCLUSIVA
          </span>
          
          <h1 className="text-4xl sm:text-7xl font-bold tracking-wider text-[#EDE3CE] leading-tight" style={{ fontFamily: 'Cinzel, serif' }}>
            A raridade que você busca, <br />
            <span className="text-transparent bg-clip-text bg-linear-to-r from-[#C6A15B] via-[#E6C67C] to-[#C6A15B]">
              disponível agora.
            </span>
          </h1>

          <p className="max-w-2xl mx-auto text-sm sm:text-base text-[#9C9486] leading-relaxed">
            Acervo premium de cartas avulsas (singles) com rigor absoluto em conservação. 
            Do colecionador para o colecionador, sem intermediários.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link href="/cards" className="w-full sm:w-auto bg-[#C6A15B] hover:bg-[#D4B06A] text-[#0C0A08] px-8 py-4 rounded-xl font-bold text-xs uppercase tracking-widest transition-all shadow-xl shadow-[#C6A15B]/20 text-center">
              Explorar O Acervo
            </Link>
            <Link href="https://chat.whatsapp.com/BMj9MaprUD32iQFg6QJ7uy" target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto bg-[#171310] hover:bg-[#201A16] border border-[#2E2820] text-[#EDE3CE] px-8 py-4 rounded-xl font-bold text-xs uppercase tracking-widest transition-all text-center flex items-center justify-center gap-2">
              Entrar no grupo
            </Link>
          </div>
        </div>
      </section>

      {/* 2. DIFERENCIAIS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-10 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-[#171310] border border-[#2E2820] p-6 rounded-2xl space-y-2 group hover:border-[#C6A15B]/50 transition-all">
            <div className="text-[#C6A15B] font-bold text-lg" style={{ fontFamily: 'Cinzel, serif' }}>I. Rigor NM / Mint</div>
            <p className="text-xs text-[#9C9486] leading-relaxed">Cartas avaliadas minuciosamente para garantir o mais alto padrão de conservação.</p>
          </div>
          <div className="bg-[#171310] border border-[#2E2820] p-6 rounded-2xl space-y-2 group hover:border-[#C6A15B]/50 transition-all">
            <div className="text-[#C6A15B] font-bold text-lg" style={{ fontFamily: 'Cinzel, serif' }}>II. Envio Seguro</div>
            <p className="text-xs text-[#9C9486] leading-relaxed">Embalagem reforçada, cartas raras com sleeves e toda segurança.</p>
          </div>
          <div className="bg-[#171310] border border-[#2E2820] p-6 rounded-2xl space-y-2 group hover:border-[#C6A15B]/50 transition-all">
            <div className="text-[#C6A15B] font-bold text-lg" style={{ fontFamily: 'Cinzel, serif' }}>III. Curadoria Rara</div>
            <p className="text-xs text-[#9C9486] leading-relaxed">Seleção focada em edições especiais, artes raras e colecionadores.</p>
          </div>
        </div>
      </section>

      {/* 3. DESTAQUES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-10 pb-24">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-10 gap-4 border-b border-[#2E2820] pb-6">
          <div>
            <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#C6A15B]">VITRINE EM DESTAQUE</span>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-wider text-[#EDE3CE] mt-1" style={{ fontFamily: 'Cinzel, serif' }}>Destaques Recentes</h2>
          </div>
          <Link href="/cards" className="text-xs font-semibold uppercase tracking-widest text-[#C6A15B] hover:text-[#E6C67C] transition-colors flex items-center gap-2">
            Ver catálogo completo →
          </Link>
        </div>

        {featuredProducts.length === 0 ? (
          <div className="text-center py-12 bg-[#171310] border border-[#2E2820] rounded-2xl">
            <p className="text-[#9C9486] text-sm">Nenhum produto em destaque no momento.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {featuredProducts.map((carta: Product) => (
              <ProductCard 
                key={carta.id} 
                {...carta} 
                status={carta.status || 'Em Estoque'} 
              />
            ))}
          </div>
        )}
      </section>

      {/* 4. LEILÕES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-10 pb-24">
        <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-5xl font-bold text-[#EDE3CE]" style={{ fontFamily: 'Cinzel, serif' }}>Leilões</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {auctionServices.map((service, index) => (
                <div key={index} className="bg-[#171310] border border-[#2E2820] p-8 rounded-2xl">
                    <h3 className="text-[#C6A15B] font-bold text-xl mb-4" style={{ fontFamily: 'Cinzel, serif' }}>{service.title}</h3>
                    <p className="text-sm text-[#9C9486] leading-relaxed">{service.desc}</p>
                </div>
            ))}
        </div>
      </section>
    </main>
  );
}