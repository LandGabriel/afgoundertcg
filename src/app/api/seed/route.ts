import { NextResponse } from 'next/server';
import { createClient } from '@sanity/client';
import { ALL_PRODUCTS } from '../../../data/products';

const writeClient = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  apiVersion: '2024-01-01',
  token: process.env.SANITY_API_TOKEN,
  useCdn: false,
});

export async function GET() {
  try {
    // 1. Apaga TUDO o que existe no Sanity para zerar as duplicações
    const existingProducts = await writeClient.fetch(`*[_type == "product"]._id`);
    if (existingProducts.length > 0) {
      const transaction = writeClient.transaction();
      existingProducts.forEach((id: string) => transaction.delete(id));
      await transaction.commit();
    }

    // 2. Insere as cartas oficiais do products.ts sem repetir
    const results = [];
    for (const product of ALL_PRODUCTS) {
      let imgPath = product.imageUrl || '';
      if (imgPath && !imgPath.startsWith('/')) {
        imgPath = `/${imgPath}`;
      }

      const doc = {
        _type: 'product',
        title: product.title,
        price: product.price,
        status: product.status,
        colecao: product.colecao || '',
        numero: product.numero || '',
        raridade: product.raridade || '',
        condicao: product.condicao || 'NM',
        idioma: product.idioma || 'Português',
        artista: product.artista || '',
        destaque: product.destaque || false,
        quantidade: product.quantidade ?? 1,
        isActive: product.isActive ?? true,
        order: product.order || 99,
        type: product.type || 'single',
        comboItems: product.comboItems || [],
        imageUrl: imgPath, // Salva o caminho como texto puro para exibir do public/images/
      };

      const created = await writeClient.create(doc);
      results.push(created);
    }

    return NextResponse.json({ 
      success: true, 
      message: `Sucesso absoluto! Banco limpo e ${results.length} cartas migradas sem duplicar!` 
    });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Erro desconhecido ao importar cartas';
    console.error('Erro ao importar cartas:', error);
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}