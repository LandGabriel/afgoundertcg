import { type Rule } from 'sanity';

export const product = {
  name: 'product',
  title: 'Cartas (Singles & Combos)',
  type: 'document',
  fields: [
    {
      name: 'title',
      title: 'Nome da Carta',
      type: 'string',
      validation: (rule: Rule) => rule.required(),
    },
    {
      name: 'price',
      title: 'Preço (Ex: R$ 60,00)',
      type: 'string',
      validation: (rule: Rule) => rule.required(),
    },
    {
  name: 'imageUrl', // ou 'image'
  title: 'Imagem da Carta',
  type: 'image',
  options: {
    hotspot: true, 
  },
},
    {
      name: 'quantidade',
      title: 'Quantidade em Estoque',
      type: 'number',
      validation: (rule: Rule) => rule.required(),
    },
   {
      name: 'colecao',
      title: 'Coleção / Edição',
      type: 'string',
      options: {
        list: [
          'Mega Evolução',
          'Fogo Fantasmagórico',
          'Pitch Black',
          'Heróis Excelsos',
          'Rivais Predestinados',
          'Equilíbrio Perfeito',
          'Espada e Escudo',
          'Mega Evolução Promo',
          'Evoluções Prismáticas',
          'Destinos de Paldea',
          'Fenda Paradoxal',
          'Sol e Lua Promos',
          'Celebrações 2021',
          'Reinado Arrepiante',
          'Raio Preto',
          'Fogo Branco',
        ],
      },
    },
    {
      name: 'numero',
      title: 'Número da Carta (Ex: 046/∞)',
      type: 'string',
    },
    {
      name: 'raridade',
      title: 'Raridade',
      type: 'string',
      options: {
        list: [
          'Ilustração Rara Especial',
          'Ilustração Rara',
          'Rara Ultra',
          'Rara Secreta',
          'Promocional',
          'Rara Holográfica',
          'Rara Dupla',
        ],
      },
    },
    {
      name: 'condicao',
      title: 'Condição',
      type: 'string',
      options: {
        list: ['NM', 'LP/SP', 'MP', 'HP'],
      },
    },
    {
      name: 'idioma',
      title: 'Idioma',
      type: 'string',
      options: {
        list: ['Português', 'Inglês', 'Japonês'],
      },
    },
    {
      name: 'artista',
      title: 'Artista',
      type: 'string',
    },
    {
      name: 'destaque',
      title: 'Destacar na Página Inicial?',
      type: 'boolean',
    },
    {
      name: 'isActive',
      title: 'Ativo na Loja (Visível)?',
      type: 'boolean',
      initialValue: true,
    },
    {
      name: 'order',
      title: 'Ordem de Prioridade (Ex: 1 para Especial, 2 para Rara...)',
      type: 'number',
    },
    {
      name: 'type',
      title: 'Tipo de Produto',
      type: 'string',
      options: {
        list: [
          { title: 'Carta Única (Single)', value: 'single' },
          { title: 'Combo', value: 'combo' },
        ],
      },
      initialValue: 'single',
    },
    {
      name: 'comboItems',
      title: 'Itens do Combo (Se for combo)',
      type: 'array',
      of: [{ type: 'string' }],
    },
  ],
};

export default product;