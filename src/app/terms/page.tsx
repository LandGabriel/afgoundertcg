"use client";

import React from 'react';
import Link from 'next/link';

export default function Terms() {
  return (
    <main className="min-h-screen bg-[#0C0A08] text-[#EDE3CE]">
      <article className="max-w-4xl mx-auto px-6 pt-48 pb-24">
        
        {/* Cabeçalho */}
        <header className="mb-12 space-y-4">
          <div className="flex items-center gap-4 text-xs font-bold uppercase tracking-[0.2em] text-[#8A6B34]">
            <Link href="/" className="hover:text-[#EDE3CE] transition-colors flex items-center gap-2 cursor-pointer">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path>
              </svg>
              Voltar para a Home
            </Link>
            <span className="text-[#2E2820]">|</span>
            <span className="text-[#C6A15B] flex items-center gap-2">
              Política de Privacidade
            </span>
          </div>
          
          <h1 className="text-4xl md:text-5xl font-bold tracking-wider text-[#EDE3CE]" style={{ fontFamily: 'Cinzel, serif' }}>
            Termos de Serviço e <span className="text-[#C6A15B]">Privacidade</span>
          </h1>
          
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#8A6B34]">
            Última atualização: 16 de julho de 2026
          </p>
          
          <p className="text-sm sm:text-base text-[#9C9486] leading-relaxed max-w-3xl pt-2">
            A presente política tem por finalidade informar, de forma clara e transparente, as regras de negócio e como a <strong className="text-[#EDE3CE]">AG Founder TCG</strong> protege tanto a sua operação quanto os dados pessoais de seus colecionadores.
            <br /><br />
            Ao acessar o site, participar de nossos grupos ou realizar uma encomenda, o usuário declara estar ciente e de acordo com as práticas e regras descritas abaixo.
          </p>
        </header>

        {/* Corpo do Documento */}
        <section className="space-y-6 leading-relaxed">
          {[
            { title: "1. Natureza do Serviço", body: "A AG Founder TCG atua na importação sob encomenda e pronta entrega de cartas avulsas (singles), boxes, coleções e acessórios relacionados a TCG. Nossa curadoria garante a autenticidade e a ponte segura entre o mercado japonês e o colecionador brasileiro." },
            { title: "2. Leilões e Compromisso de Compra", body: "Os lances realizados em nossos grupos oficiais (WhatsApp, Discord ou demais plataformas) constituem um compromisso firme e irrevogável de compra. O não pagamento de um lote arrematado dentro do prazo estipulado prejudica toda a comunidade e resultará no bloqueio definitivo e banimento do usuário de todas as nossas plataformas." },
            { title: "3. Pilha de Cartas e Abandono de Produtos", body: "Para ajudar nossos clientes a economizar no frete, permitimos que as cartas adquiridas sejam acumuladas (formando uma \"pilha\") por até 35 dias. No entanto, caso o cliente não solicite o envio, não realize o pagamento do frete ou não responda às nossas tentativas de contato no prazo máximo de 60 dias corridos após a primeira compra retida, os produtos serão considerados legalmente abandonados para cobrir custos operacionais e de armazenagem, sem direito a qualquer tipo de reembolso." },
            { title: "4. Política de Arrependimento e Produtos Selados", body: "Em conformidade com o Código de Defesa do Consumidor (CDC), oferecemos 7 dias para arrependimento em compras online. Contudo, ATENÇÃO: para produtos selados (Booster Boxes, Pacotes, Coleções), a devolução SÓ será aceita se os lacres originais de fábrica estiverem absolutamente intactos. Ao abrir o pacote ou a caixa, o produto perde sua natureza de item surpresa colecionável, impossibilitando a devolução." },
            { title: "5. Condição das Cartas Avulsas (Singles)", body: "As cartas avulsas são avaliadas por nossa equipe técnica sob padrões internacionais (Ex: NM - Near Mint, LP - Lightly Played, etc.) e acompanham fotos reais detalhadas em nosso catálogo. Ao adquirir uma carta avulsa, o cliente atesta concordância com a condição visual apresentada. Pequenas variações subjetivas de graduação não configuram vício ou defeito do produto." },
            { title: "6. Coleta de Dados: Uso do CPF e WhatsApp", body: "Coletamos o seu CPF estritamente por exigência da Receita Federal e dos Correios para a emissão de documentos fiscais e viabilização do desembaraço aduaneiro das importações. O seu WhatsApp é utilizado de forma segura para cruzar seus arremates nos leilões com o seu painel do site. A AG Founder TCG não vende, aluga ou compartilha seus dados pessoais para fins publicitários de terceiros." },
            { title: "7. Prevenção a Fraudes e Segurança", body: "Para proteger nossos clientes e a integridade de nossa loja contra chargebacks e golpes, tratamos dados de navegação (IP, cookies) e nos reservamos o direito de solicitar confirmações adicionais de identidade (como foto de documento) em pedidos que o sistema classifique como suspeitos. A recusa no fornecimento pode acarretar o cancelamento preventivo da compra." },
            { title: "8. Alterações e Atualizações", body: "A AG Founder TCG reserva-se o direito de alterar estes Termos a qualquer momento, para adequação a novas leis ou novos processos da empresa. A versão atualizada estará sempre disponível nesta página." }
          ].map((item, idx) => (
            <div key={idx} className="bg-[#171310] border border-[#2E2820] p-6 sm:p-8 rounded-xl shadow-xl relative space-y-2">
              <div className="absolute top-2 left-2 w-2 h-2 border-t border-l border-[#8A6B34]"></div>
              <h2 className="text-lg font-bold text-[#C6A15B] tracking-wider" style={{ fontFamily: 'Cinzel, serif' }}>{item.title}</h2>
              <p className="text-[#9C9486] text-sm md:text-base leading-relaxed">{item.body}</p>
            </div>
          ))}
        </section>

        {/* Rodapé Interno */}
        <div className="mt-12 bg-[#171310] border border-[#2E2820] p-8 rounded-xl shadow-2xl text-center space-y-3 relative">
          <div className="absolute top-2 left-2 w-2 h-2 border-t border-l border-[#8A6B34]"></div>
          <div className="absolute bottom-2 right-2 w-2 h-2 border-b border-r border-[#8A6B34]"></div>
          <p className="font-bold text-[#EDE3CE] text-sm uppercase tracking-widest" style={{ fontFamily: 'Cinzel, serif' }}>Dúvidas sobre seus direitos ou sobre estes termos?</p>
          <p className="text-xs sm:text-sm text-[#9C9486] max-w-xl mx-auto leading-relaxed">
            Entre em contato diretamente pelo nosso <span className="font-bold text-[#C6A15B]">WhatsApp de suporte</span>. Estamos aqui para garantir que sua jornada colecionadora seja segura e transparente.
          </p>
        </div>
      </article>
    </main>
  );
}