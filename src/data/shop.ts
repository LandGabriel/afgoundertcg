export interface ShopProduct {
  id: number;
  title: string;
  price: string;
  category: string;
  status: 'Em Estoque' | 'Encomenda';
  imageUrl: string;
  idioma?: string; 
  destaque?: boolean;
  quantidade: number; // Campo obrigatório
}

export const SHOP_PRODUCTS: ShopProduct[] = [
  {
    id: 201,
    title: "Elite Trainer Box Pitch Black ME05",
    price: "R$ 390,00",
    category: "Boxes e coleções",
    status: "Em Estoque",
    imageUrl: "/images/etb_pitchblack.png",
    idioma: "Inglês",
    destaque: false,
    quantidade: 1
  },
  {
    id: 202,
    title: "Box Coleção Ilustração Parceiro Inicial - Série 1",
    price: "R$ 130,00",
    category: "Boxes e coleções",
    status: "Em Estoque",
    imageUrl: "/images/series_1.png",
    idioma: "Português",
    destaque: true,
    quantidade: 1
  },
  {
    id: 203,
    title: "Box Coleção Ilustração Parceiro Inicial - Série 2",
    price: "R$ 130,00",
    category: "Boxes e coleções",
    status: "Em Estoque",
    imageUrl: "/images/series2.png",
    idioma: "Português",
    destaque: true,
    quantidade: 2
  }
];
