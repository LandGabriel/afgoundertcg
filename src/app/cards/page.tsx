import { client } from '../../sanity/lib/client';
import CartasClient from './CartasClient';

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
  imageUrl?:
    | string
    | {
        _type?: 'image';
        asset?: {
          _ref?: string;
          url?: string;
        } | null;
      }
    | Record<string, unknown>;
  status?: 'Em Estoque' | 'Encomenda';
}

async function getAllProducts(): Promise<Product[]> {
  // Busca todos os produtos ativos ou criados recentemente no Sanity
  const query = `*[_type == "product" && (isActive == true || !defined(isActive))]{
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

export default async function CartasPage() {
  const products = await getAllProducts();
  return <CartasClient products={products} />;
}