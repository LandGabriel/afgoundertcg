export interface Product {
  id: number;
  title: string;
  price: string;
  status: 'Em Estoque' | 'Encomenda';
  imageUrl: string;
  colecao?: string;
  numero?: string;
  condicao?: string;
  artista?: string;
  idioma?: string;
  destaque?: boolean;
  quantidade: number;
}

export const ALL_PRODUCTS: Product[] = [
  {
    id: 1,
    title: "Chikorita",
    price: "R$ 60,00",
    status: "Em Estoque",
    imageUrl: "/images/chikorita.png",
    colecao: "Mega Evolução",
    numero: "046/∞",
    condicao: "NM",
    artista: "saboteri",
    idioma: "Português",
    destaque: false,
    quantidade: 1
  },
  {
    id: 2,
    title: "Cyndaquil",
    price: "R$ 60,00",
    status: "Em Estoque",
    imageUrl: "/images/cyndaquil.png",
    colecao: "Mega Evolução",
    numero: "047/∞",
    condicao: "NM",
    artista: "saboteri",
    idioma: "Português",
    destaque: false,
    quantidade: 1
  },
  {
    id: 3,
    title: "Totodile",
    price: "R$ 60,00",
    status: "Em Estoque",
    imageUrl: "/images/totodile.png",
    colecao: "Mega Evolução",
    numero: "048/∞",
    condicao: "NM",
    artista: "saboteri",
    idioma: "Português",
    destaque: false,
    quantidade: 1
  },
  {
    id: 6,
    title: "Meowth",
    price: "R$ 250,00",
    status: "Em Estoque",
    imageUrl: "/images/meowth.png",
    colecao: "Mega Evolução: Fogo Fantasma",
    numero: "106/094",
    condicao: "NM",
    artista: "Uninori",
    idioma: "Inglês",
    destaque: true,
    quantidade: 1
  },
  {
    id: 8,
    title: "Mega Diancie ex",
    price: "R$ 45,00",
    status: "Em Estoque",
    imageUrl: "/images/diancie.png",
    colecao: "Mega Evolução: Heróis Ascendentes (expansão especial)",
    numero: "267/217",
    condicao: "NM",
    artista: "Narano",
    idioma: "Português",
    destaque: true,
    quantidade: 2
  },
  {
    id: 9,
    title: "Electrike",
    price: "R$ 25,00",
    status: "Em Estoque",
    imageUrl: "/images/electrike.png",
    colecao: "Rivais Predestinados",
    numero: "196/182",
    condicao: "NM",
    artista: "otumami",
    idioma: "Inglês",
    destaque: false,
    quantidade: 1
  },
  {
    id: 10,
    title: "Spewpa",
    price: "R$ 12,00",
    status: "Em Estoque",
    imageUrl: "/images/spewpa.png",
    colecao: "Mega Evolução: Equilíbrio Perfeito",
    numero: "089/88",
    condicao: "NM",
    artista: "kamonabe",
    idioma: "Português",
    destaque: false,
    quantidade: 1
  },
  {
    id: 11,
    title: "Talonflame",
    price: "R$ 15,00",
    status: "Em Estoque",
    imageUrl: "/images/talonflame.png",
    colecao: "Mega Evolução: Equilíbrio Perfeito",
    numero: "091/88",
    condicao: "NM",
    artista: "OKACHEKE",
    idioma: "Português",
    destaque: false,
    quantidade: 1
  },
  {
    id: 12,
    title: "Mega Gardevoir ex",
    price: "R$ 41,00",
    status: "Em Estoque",
    imageUrl: "/images/gardevoir.png",
    colecao: "Mega Evolução",
    numero: "032/∞",
    condicao: "NM",
    artista: "Saboteri",
    idioma: "Português",
    destaque: false,
    quantidade: 1
  },
  {
    id: 13,
    title: "Mega Lucario ex",
    price: "R$ 71,00",
    status: "Em Estoque",
    imageUrl: "/images/lucario.png",
    colecao: "Mega Evolução",
    numero: "033/∞",
    condicao: "NM",
    artista: "5ban Graphics",
    idioma: "Português",
    destaque: true,
    quantidade: 1
  },
  {
    id: 14,
    title: "Moltres de Galar",
    price: "R$ 200,00",
    status: "Em Estoque",
    imageUrl: "/images/moltres.png",
    colecao: "Espada e Escudo",
    numero: "SWSH284/71",
    condicao: "NM",
    artista: "Shinji Kanda",
    idioma: "Português",
    destaque: true,
    quantidade: 1
  }
];