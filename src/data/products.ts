export interface Product {
  id: number;
  title: string;
  price: string;
  status: 'Em Estoque' | 'Encomenda';
  imageUrl: string;
  colecao?: string;
  numero?: string;
  raridade?: string;
  condicao?: string;
  artista?: string;
  idioma?: string;
  destaque?: boolean;
  quantidade: number;
  isActive?: boolean;
  type?: 'single' | 'combo'; 
  comboItems?: string[]; 
}

export const ALL_PRODUCTS: Product[] = [
  { id: 1, title: "Chikorita", price: "R$ 60,00", status: "Em Estoque", imageUrl: "/images/chikorita.png", colecao: "Mega Evolução", numero: "046/∞", raridade: "Ilustração rara", condicao: "NM", artista: "saboteri", idioma: "Português", destaque: false, quantidade: 1, isActive: false },
  { id: 2, title: "Cyndaquil", price: "R$ 60,00", status: "Em Estoque", imageUrl: "/images/cyndaquil.png", colecao: "Mega Evolução", numero: "047/∞", raridade: "Ilustração rara", condicao: "NM", artista: "saboteri", idioma: "Português", destaque: false, quantidade: 1, isActive: false },
  { id: 3, title: "Totodile", price: "R$ 60,00", status: "Em Estoque", imageUrl: "/images/totodile.png", colecao: "Mega Evolução", numero: "048/∞", raridade: "Ilustração rara", condicao: "NM", artista: "saboteri", idioma: "Português", destaque: false, quantidade: 1, isActive: false },
  { id: 6, title: "Meowth", price: "R$ 250,00", status: "Em Estoque", imageUrl: "/images/meowth.png", colecao: "Fogo Fantásmagorico", numero: "106/094", raridade: "Ilustração rara", condicao: "NM", artista: "Uninori", idioma: "Inglês", destaque: true, quantidade: 1, isActive: true },
    { id: 38, title: "Morpeko Ex", price: "R$ 450,00", status: "Em Estoque", imageUrl: "/images/morpeko.png", colecao: "Pitch Black", numero: "117/084", raridade: "Ilustração Rara Especial", condicao: "NM", artista: "", idioma: "Inglês", destaque: true, quantidade: 1, isActive: true },

  { id: 8, title: "Mega Diancie ex", price: "R$ 45,00", status: "Em Estoque", imageUrl: "/images/diancie.png", colecao: "Heróis Excelsos", numero: "267/217", raridade: "Rara Ultra", condicao: "NM", artista: "Narano", idioma: "Português", destaque: true, quantidade: 2, isActive: true },
  { id: 9, title: "Electrike", price: "R$ 25,00", status: "Em Estoque", imageUrl: "/images/electrike.png", colecao: "Rivais Predestinados", numero: "196/182", raridade: "Ilustração rara", condicao: "NM", artista: "otumami", idioma: "Inglês", destaque: true, quantidade: 1, isActive: true },
  { id: 10, title: "Spewpa", price: "R$ 12,00", status: "Em Estoque", imageUrl: "/images/spewpa.png", colecao: "Equilíbrio Perfeito", numero: "089/88", raridade: "Ilustração rara", condicao: "NM", artista: "kamonabe", idioma: "Português", destaque: false, quantidade: 1, isActive: true },
  { id: 11, title: "Talonflame", price: "R$ 15,00", status: "Em Estoque", imageUrl: "/images/talonflame.png", colecao: "Equilíbrio Perfeito", numero: "091/88", raridade: "Ilustração rara", condicao: "NM", artista: "OKACHEKE", idioma: "Português", destaque: false, quantidade: 1, isActive: true },
  { id: 12, title: "Mega Gardevoir ex", price: "R$ 41,00", status: "Em Estoque", imageUrl: "/images/gardevoir.png", colecao: "Mega Evolução", numero: "032/∞", raridade: "Promocional", condicao: "NM", artista: "Saboteri", idioma: "Português", destaque: false, quantidade: 1, isActive: true },
  { id: 13, title: "Mega Lucario ex", price: "R$ 71,00", status: "Em Estoque", imageUrl: "/images/lucario.png", colecao: "Mega Evolução", numero: "033/∞", raridade: "Promocional", condicao: "NM", artista: "5ban Graphics", idioma: "Português", destaque: true, quantidade: 1, isActive: true },
  { id: 14, title: "Moltres de Galar", price: "R$ 200,00", status: "Em Estoque", imageUrl: "/images/moltres.png", colecao: "Espada e Escudo", numero: "SWSH284/71", raridade: "Promocional", condicao: "NM", artista: "Shinji Kanda", idioma: "Português", destaque: false, quantidade: 1, isActive: false },
  { id: 15, title: "Turtwig", price: "R$ 30,00", status: "Em Estoque", imageUrl: "/images/turtwig.png", colecao: "Mega evolução Promo", numero: "40", raridade: "Ilustração rara", condicao: "NM", artista: "saboteri", idioma: "Português", destaque: false, quantidade: 1, isActive: true },
  { id: 16, title: "Chimchar", price: "R$ 30,00", status: "Em Estoque", imageUrl: "/images/chimchar.png", colecao: "Mega evolução Promo", numero: "41", raridade: "Ilustração rara", condicao: "NM", artista: "saboteri", idioma: "Português", destaque: false, quantidade: 1, isActive: true },
  { id: 17, title: "Piplup", price: "R$ 30,00", status: "Em Estoque", imageUrl: "/images/piplup.png", colecao: "Mega evolução Promo", numero: "42", raridade: "Ilustração rara", condicao: "NM", artista: "saboteri", idioma: "Português", destaque: false, quantidade: 1, isActive: true },
  { id: 18, title: "Rowlet", price: "R$ 30,00", status: "Em Estoque", imageUrl: "/images/rowlet.png", colecao: "Mega evolução Promo", numero: "43", raridade: "Ilustração rara", condicao: "NM", artista: "saboteri", idioma: "Português", destaque: false, quantidade: 1, isActive: true },
  { id: 19, title: "Litten", price: "R$ 30,00", status: "Em Estoque", imageUrl: "/images/litten.png", colecao: "Mega evolução Promo", numero: "44", raridade: "Ilustração rara", condicao: "NM", artista: "saboteri", idioma: "Português", destaque: false, quantidade: 1, isActive: true },
  { id: 20, title: "Popplio", price: "R$ 30,00", status: "Em Estoque", imageUrl: "/images/popplio.png", colecao: "Mega evolução Promo", numero: "45", raridade: "Ilustração rara", condicao: "NM", artista: "saboteri", idioma: "Português", destaque: false, quantidade: 1, isActive: true },
  { id: 21, title: "Rowlet", price: "R$ 29,00", status: "Em Estoque", imageUrl: "/images/rowlet2.png", colecao: "Equilíbrio Perfeito", numero: "090/088", raridade: "Ilustração rara", condicao: "NM", artista: "uratsuka", idioma: "Inglês", destaque: false, quantidade: 1, isActive: true },
  { id: 22, title: "Brassius", price: "R$ 7,00", status: "Em Estoque", imageUrl: "/images/brassius.png", colecao: "Evoluções prismáticas", numero: "135/131", raridade: "Rara Ultra", condicao: "NM", artista: "Gidora", idioma: "Português", destaque: false, quantidade: 1, isActive: true },
  { id: 23, title: "Mega Heracross Ex", price: "R$ 10,00", status: "Em Estoque", imageUrl: "/images/heracross.png", colecao: "Fogo Fantásmagorico", numero: "108/194", raridade: "Rara Ultra", condicao: "NM", artista: "5ban", idioma: "Português", destaque: false, quantidade: 1, isActive: true },
  { id: 24, title: "Rotom Ex", price: "R$ 9,00", status: "Em Estoque", imageUrl: "/images/rottom.png", colecao: "Fogo Fantásmagorico", numero: "111/094", raridade: "Rara Ultra", condicao: "NM", artista: "5ban", idioma: "Português", destaque: false, quantidade: 1, isActive: true },
  { id: 25, title: "Canari", price: "R$ 20,00", status: "Em Estoque", imageUrl: "/images/canari.png", colecao: "Heróis Excelsos", numero: "257/217", raridade: "Rara Secreta", condicao: "NM", artista: "Saito", idioma: "Português", destaque: false, quantidade: 1, isActive: true },
  { 
    id: 26, 
    title: "Combo Bulk 15 cartas - 3x Foil", 
    price: "R$ 5,00", 
    status: "Em Estoque", 
    imageUrl: "/images/clefairy.png", 
    colecao: "Equilíbrio Perfeito", 
    numero: "---", 
    raridade: "Foil", 
    condicao: "", 
    artista: "Diversos", 
    idioma: "Português", 
    destaque: false, 
    quantidade: 1, 
    isActive: true,
    type: 'combo', 
    comboItems: [
      "3x Foil ( Clefairy 030/088, Energia Crescente 086/088 e Rattata 060/088", 
      "12x Cartas 009, 010, 014, 015, 027, 038, 040, 042, 046, 059, 074 e 085/088", 
    ]
  },
  { 
    id: 36, 
    title: "Combo Bulk 12 cartas - 2x Foil", 
    price: "R$ 4,00", 
    status: "Em Estoque", 
    imageUrl: "/images/xerneas.png", 
    colecao: "Caos Ascendente", 
    numero: "---", 
    raridade: "Foil", 
    condicao: "", 
    artista: "Diversos", 
    idioma: "Português", 
    destaque: false, 
    quantidade: 1, 
    isActive: true,
    type: 'combo', 
    comboItems: [
      "2x Foil ( Xerness 042/086 e Trevenant 039/086", 
      "12x 014, 020, 030, 033, 040, 056, 066, 074, 076 e 077", 
    ]
  },
  { 
    id: 37, 
    title: "Combo Bulk 13 cartas - 2x Foil", 
    price: "R$ 5,00", 
    status: "Em Estoque", 
    imageUrl: "/images/zacian.png", 
    colecao: "Asc, Meg e Pfl", 
    numero: "---", 
    raridade: "Foil", 
    condicao: "", 
    artista: "Diversos", 
    idioma: "Português", 
    destaque: false, 
    quantidade: 1, 
    isActive: true,
    type: 'combo', 
    comboItems: [
      "2x Foil ( Zacian 045/094 e Pachirisu 051/132", 
      "11x Cartas 001/217, 003/131, 020/217, 021/217, 027/094, 054/132, 055/217, 057/132, 069/132, 087/217, 080/088", 
    ]
  },
  { id: 29, title: "Mega Abomasnow Ex", price: "R$ 5,00", status: "Em Estoque", imageUrl: "/images/abomasnow.png", colecao: "Mega evolução", numero: "036/132", raridade: "Rara Dupla", condicao: "NM", artista: "5ban", idioma: "Inglês", destaque: false, quantidade: 1, isActive: true },
  { id: 30, title: "Mega Absol Ex", price: "R$ 7,00", status: "Em Estoque", imageUrl: "/images/absol.png", colecao: "Mega evolução", numero: "086/132", raridade: "Rara Dupla", condicao: "NM", artista: "CG Works", idioma: "Inglês", destaque: false, quantidade: 1, isActive: true },
  { id: 31, title: "Ogerpon Máscara Fornalha Ex", price: "R$ 5,00", status: "Em Estoque", imageUrl: "/images/ogerpon.png", colecao: "Evoluções prismáticas", numero: "017/131", raridade: "Rara Dupla", condicao: "NM", artista: "5ban", idioma: "Português", destaque: false, quantidade: 1, isActive: true },
  { id: 32, title: "Mega Meganium Ex", price: "R$ 8,00", status: "Em Estoque", imageUrl: "/images/meganium.png", colecao: "Heróis Excelsos", numero: "34", raridade: "Promocional", condicao: "NM", artista: "5ban", idioma: "Português", destaque: false, quantidade: 1, isActive: true },
  { id: 33, title: "Mega Charizard X", price: "R$ 17,00", status: "Em Estoque", imageUrl: "/images/charizard.png", colecao: "Fogo Fantásmagorico", numero: "013/094", raridade: "Rara Dupla", condicao: "NM", artista: "takuyoa", idioma: "Português", destaque: false, quantidade: 1, isActive: true },
  { id: 34, title: "Mismagius Ex", price: "R$ 4,00", status: "Em Estoque", imageUrl: "/images/mismagius.png", colecao: "Fogo Fantásmagorico", numero: "036/094", raridade: "Rara Dupla", condicao: "NM", artista: "5ban", idioma: "Português", destaque: false, quantidade: 1, isActive: true },
  { id: 35, title: "Umbreon Ex", price: "R$ 26,00", status: "Em Estoque", imageUrl: "/images/umbreon.png", colecao: "Evoluções prismáticas", numero: "060/131", raridade: "Rara Dupla", condicao: "NM", artista: "takuyoa", idioma: "Português", destaque: false, quantidade: 1, isActive: true },
  { id: 39, title: "Thievul", price: "R$ 15,00", status: "Em Estoque", imageUrl: "/images/thievul.png", colecao: "Pitch Black", numero: "092/084", raridade: "Ilustração Rara", condicao: "NM", artista: "Jerky", idioma: "Inglês", destaque: true, quantidade: 1, isActive: true },
  { id: 40, title: "Palafin", price: "R$ 10,00", status: "Em Estoque", imageUrl: "/images/palafin.png", colecao: "Destinos de Paldea", numero: "225/091", raridade: "Ilustração Rara", condicao: "NM", artista: "Okagi", idioma: "Português", destaque: false, quantidade: 1, isActive: true },
  { id: 41, title: "Blitzle", price: "R$ 40,00", status: "Em Estoque", imageUrl: "/images/blitzle.png", colecao: "Fenda Paradoxal", numero: "195/182", raridade: "Ilustração Rara", condicao: "NM", artista: "Matazo", idioma: "Português", destaque: false, quantidade: 1, isActive: true },
  { id: 42, title: "Dugtrio da Equipe Rocket", price: "R$ 24,00", status: "Em Estoque", imageUrl: "/images/dugtrio.png", colecao: "Heróis Excelsos", numero: "239/217", raridade: "Ilustração Rara", condicao: "NM", artista: "Whisker", idioma: "Português", destaque: false, quantidade: 1, isActive: true },
  { id: 43, title: "Marill", price: "R$ 38,00", status: "Em Estoque", imageUrl: "/images/marill.png", colecao: "Heróis Excelsos", numero: "232/217", raridade: "Ilustração Rara", condicao: "NM", artista: "", idioma: "Português", destaque: true, quantidade: 1, isActive: true },
  { id: 44, title: "Stunfisk Ex", price: "R$ 3,00", status: "Em Estoque", imageUrl: "/images/stunfisk.png", colecao: "Heróis Excelsos", numero: "252/217", raridade: "Rara Secreta", condicao: "NM", artista: "", idioma: "Português", destaque: false, quantidade: 1, isActive: true },
  { id: 45, title: "Mega Latias Ex", price: "R$ 3,00", status: "Em Estoque", imageUrl: "/images/latias.png", colecao: "Mega evolução", numero: "100/132", raridade: "Rara Dupla", condicao: "NM", artista: "", idioma: "Português", destaque: false, quantidade: 1, isActive: true },
  { id: 46, title: "Mewtwo", price: "R$ 32,00", status: "Em Estoque", imageUrl: "/images/mewtwo.png", colecao: "Sol e Lua Promos", numero: "5M214", raridade: "Promocional", condicao: "NM", artista: "", idioma: "Português", destaque: true, quantidade: 1, isActive: true },
  { id: 47, title: "Rashiram", price: "R$ 1,00", status: "Em Estoque", imageUrl: "/images/rashiram.png", colecao: "Celebrações 2021", numero: "002/025", raridade: "Rara Holográfica", condicao: "NM", artista: "", idioma: "Português", destaque: false, quantidade: 1, isActive: true },
  { id: 48, title: "Cheren", price: "R$ 5,00", status: "Em Estoque", imageUrl: "/images/cheren.png", colecao: "Heróis Excelsos", numero: "258/217", raridade: "Rara Secreta", condicao: "NM", artista: "", idioma: "Português", destaque: false, quantidade: 1, isActive: true }
];