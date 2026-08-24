"use client";
import React, { useState, useEffect, useCallback } from 'react';
import { useCart } from '../context/CartContext';
import { supabase } from '../utils/supabase';
import { User } from '@supabase/supabase-js';

interface FreteOpcao {
  nome: string;
  valor: number;
  prazo: string;
}

export default function CartSidebar() {
  const { cart, removeFromCart, isOpen, setIsOpen, isLoaded } = useCart();
  
  // Trava para evitar erro de Hidratação (SSR vs Client)
  const [isMounted, setIsMounted] = useState(false);

  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<{ nome?: string; cpf?: string; telefone?: string; cep?: string } | null>(null);
  const [loadingAuth, setLoadingAuth] = useState(true);

  const [cepInput, setCepInput] = useState("");
  const [freteCalculado, setFreteCalculado] = useState(false);
  const [opcoesFrete, setOpcoesFrete] = useState<FreteOpcao[]>([]);
  const [freteSelecionado, setFreteSelecionado] = useState<FreteOpcao | null>(null);
  const [loadingCep, setLoadingCep] = useState(false);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      setIsMounted(true);
    });

    return () => window.cancelAnimationFrame(frame);
  }, []);

  const calcularFreteAutomatico = useCallback((cepVal: string) => {
    const limpo = cepVal.replace(/\D/g, '');
    if (limpo.length !== 8) return;

    setLoadingCep(true);
    setTimeout(() => {
      const opcoes: FreteOpcao[] = [
        { nome: 'Carta Registrada (Protegida)', valor: 12.00, prazo: '5 a 8 dias úteis' },
        { nome: 'PAC (Encomenda Econômica)', valor: 22.50, prazo: '6 a 10 dias úteis' },
        { nome: 'SEDEX (Envio Expresso)', valor: 38.00, prazo: '2 a 4 dias úteis' }
      ];
      setOpcoesFrete(opcoes);
      setFreteSelecionado(opcoes[0]);
      setFreteCalculado(true);
      setLoadingCep(false);
    }, 500);
  }, []);

  useEffect(() => {
    const checkUser = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (session?.user) {
        setUser(session.user);
        const { data: perfil } = await supabase
          .from('perfis')
          .select('nome, cpf, telefone, cep')
          .eq('id', session.user.id)
          .single();
        if (perfil) {
          setProfile(perfil);
          if (perfil.cep) {
            setCepInput(perfil.cep);
            calcularFreteAutomatico(perfil.cep);
          }
        }
      } else {
        setUser(null);
        setProfile(null);
      }
      setLoadingAuth(false);
    };

    checkUser();

    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (session?.user) {
        setUser(session.user);
        const { data: perfil } = await supabase
          .from('perfis')
          .select('nome, cpf, telefone, cep')
          .eq('id', session.user.id)
          .single();
        if (perfil) {
          setProfile(perfil);
          if (perfil.cep) {
            setCepInput(perfil.cep);
            calcularFreteAutomatico(perfil.cep);
          }
        }
      } else {
        setUser(null);
        setProfile(null);
      }
      setLoadingAuth(false);
    });

    return () => subscription.unsubscribe();
  }, [calcularFreteAutomatico, isOpen]);

  const handleCalcularFreteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    calcularFreteAutomatico(cepInput);
  };

  const subtotal = cart.reduce((acc, item) => {
    const valor = parseFloat(item.price.replace('R$', '').replace('.', '').replace(',', '.'));
    return acc + valor;
  }, 0);

  const valorFreteNum = freteSelecionado ? freteSelecionado.valor : 0;
  const totalGeral = subtotal + valorFreteNum;

  const handleWhatsAppCheckout = () => {
    const itensMensagem = cart.map(item => `• ${item.title} (${item.price})`).join('%0A');
    const freteInfo = freteSelecionado ? `%0A*Frete:* ${freteSelecionado.nome} (R$ ${freteSelecionado.valor.toFixed(2).replace('.', ',')})` : '%0A*Frete:* A combinar';
    const clienteInfo = profile ? `%0A%0A*Cliente:* ${profile.nome || 'Não informado'}%0A*CPF:* ${profile.cpf || 'Não informado'}%0A*Tel:* ${profile.telefone || 'Não informado'}%0A*CEP:* ${cepInput}` : '';
    
    const texto = `Olá! Gostaria de finalizar meu pedido AG FOUNDER TCG:%0A%0A${itensMensagem}${freteInfo}${clienteInfo}%0A%0A*Total Geral:* R$ ${totalGeral.toFixed(2).replace('.', ',')}`;
    window.open(`https://wa.me/5551991016371?text=${texto}`, '_blank');
  };

  // Evita renderização divergente no SSR
  if (!isMounted) return null;

  return (
    <>
      {isOpen && (
        <div 
          className="fixed inset-0 bg-[#0C0A08]/70 backdrop-blur-sm z-[9998] transition-opacity" 
          onClick={() => setIsOpen(false)} 
        />
      )}
      
      <div 
        className={`fixed top-0 right-0 h-full w-full sm:w-[420px] bg-[#171310] text-[#EDE3CE] shadow-2xl z-[9999] transform transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        } flex flex-col border-l border-[#2E2820]`}
      >
        <div className="p-6 flex justify-between items-center border-b border-[#2E2820] relative">
          <div className="absolute top-2 left-2 w-2 h-2 border-t border-l border-[#8A6B34]"></div>
          <h2 className="text-lg font-bold tracking-wider text-[#EDE3CE]" style={{ fontFamily: 'Cinzel, serif' }}>
            Seu Acervo <span className="text-[#C6A15B]">(Carrinho)</span>
          </h2>
          <button 
            onClick={() => setIsOpen(false)} 
            className="text-[#9C9486] hover:text-[#EDE3CE] font-bold text-lg cursor-pointer transition-colors"
          >
            ✕
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {!isLoaded ? (
            <div className="text-center py-20 text-xs text-[#9C9486]">Carregando acervo...</div>
          ) : cart.length === 0 ? (
            <div className="text-center py-20 space-y-3">
              <span className="text-3xl text-[#8A6B34]">📦</span>
              <p className="text-sm text-[#9C9486] font-medium tracking-wide">Seu carrinho está vazio.</p>
              <p className="text-[11px] text-[#9C9486]/60">Explore nossas cartas e produtos selados para iniciar sua pilha.</p>
            </div>
          ) : (
            <>
              <div className="space-y-3">
                {cart.map((item, index) => (
                  <div key={index} className="flex justify-between items-start bg-[#0C0A08] border border-[#2E2820] p-3.5 rounded-xl shadow-sm">
                    <div className="space-y-0.5">
                      <p className="font-bold text-xs sm:text-sm text-[#EDE3CE] leading-snug" style={{ fontFamily: 'Cinzel, serif' }}>{item.title}</p>
                      <p className="text-xs font-bold text-[#C6A15B] tracking-wide">{item.price}</p>
                    </div>
                    <button 
                      onClick={() => removeFromCart(item.cartId)} 
                      className="text-[#9E2B25] hover:text-red-400 text-[10px] uppercase font-bold tracking-widest ml-4 cursor-pointer transition-colors"
                    >
                      Remover
                    </button>
                  </div>
                ))}
              </div>

              <div className="bg-[#0C0A08] border border-[#2E2820] p-4 rounded-xl space-y-3">
                <div className="flex items-center gap-2">
                  <span className="text-sm">📍</span>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#C6A15B]">Simular Frete & Prazo</h3>
                </div>

                <form onSubmit={handleCalcularFreteSubmit} className="flex gap-2">
                  <input 
                    type="text" 
                    maxLength={8}
                    placeholder="Digite seu CEP" 
                    value={cepInput}
                    onChange={(e) => setCepInput(e.target.value)}
                    className="flex-1 bg-[#171310] border border-[#2E2820] px-3 py-2 rounded text-xs text-[#EDE3CE] font-mono focus:outline-none focus:border-[#C6A15B]"
                  />
                  <button 
                    type="submit"
                    className="bg-[#C6A15B] hover:bg-[#E6C67C] text-[#0C0A08] px-4 py-2 rounded font-bold text-[10px] uppercase tracking-wider transition-all cursor-pointer"
                  >
                    {loadingCep ? "Calculando..." : "Calcular"}
                  </button>
                </form>

                {freteCalculado && (
                  <div className="space-y-2 pt-2 border-t border-[#2E2820]">
                    <p className="text-[10px] text-[#9C9486] uppercase tracking-wider">Opções disponíveis para o CEP {cepInput}:</p>
                    <div className="space-y-1.5">
                      {opcoesFrete.map((op, idx) => (
                        <label 
                          key={idx} 
                          className={`flex items-center justify-between p-2.5 rounded border cursor-pointer transition-all ${
                            freteSelecionado?.nome === op.nome 
                              ? 'bg-[#C6A15B]/10 border-[#C6A15B] text-[#EDE3CE]' 
                              : 'bg-[#171310] border-[#2E2820] text-[#9C9486] hover:border-[#8A6B34]'
                          }`}
                        >
                          <div className="flex items-center gap-2.5">
                            <input 
                              type="radio" 
                              name="opcaoFrete"
                              checked={freteSelecionado?.nome === op.nome}
                              onChange={() => setFreteSelecionado(op)}
                              className="accent-[#C6A15B]"
                            />
                            <div>
                              <p className="text-xs font-bold text-[#EDE3CE]">{op.nome}</p>
                              <p className="text-[10px] text-[#9C9486]">{op.prazo}</p>
                            </div>
                          </div>
                          <span className="text-xs font-bold text-[#C6A15B] font-mono">
                            R$ {op.valor.toFixed(2).replace('.', ',')}
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </>
          )}
        </div>

        {isLoaded && cart.length > 0 && (
          <div className="p-6 border-t border-[#2E2820] bg-[#0C0A08] space-y-4">
            <div className="space-y-1.5 pt-1">
              <div className="flex justify-between items-center text-xs text-[#9C9486]">
                <span>Subtotal dos Produtos:</span>
                <span className="font-mono">R$ {subtotal.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
              </div>
              <div className="flex justify-between items-center text-xs text-[#9C9486]">
                <span>Frete ({freteSelecionado?.nome || 'Não selecionado'}):</span>
                <span className="font-mono">
                  {freteSelecionado ? `R$ ${freteSelecionado.valor.toFixed(2).replace('.', ',')}` : '---'}
                </span>
              </div>
              <div className="flex justify-between items-center pt-2 border-t border-[#2E2820]">
                <span className="text-xs uppercase tracking-[0.2em] text-[#C6A15B] font-bold">Total Geral</span>
                <span className="text-xl font-bold text-[#C6A15B] font-mono">
                  R$ {totalGeral.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                </span>
              </div>
            </div>
            
            {loadingAuth ? (
              <div className="text-center py-3 text-xs text-[#9C9486]">Verificando autenticação...</div>
            ) : user ? (
              <button 
                onClick={handleWhatsAppCheckout}
                className="w-full bg-[#25D366] hover:bg-[#20bd5a] text-white py-3.5 rounded-xl font-bold text-xs uppercase tracking-[0.2em] transition-all shadow-md cursor-pointer flex items-center justify-center gap-2"
              >
                <span>💬</span> Finalizar no WhatsApp
              </button>
            ) : (
              <div className="space-y-2 pt-1">
                <div className="p-3 bg-[#C6A15B]/10 border border-[#C6A15B]/30 rounded-lg text-center space-y-1">
                  <p className="text-[11px] font-bold text-[#C6A15B] uppercase tracking-wider">⚠️ Conta Obrigatória</p>
                  <p className="text-[10px] text-[#9C9486] leading-relaxed">
                    Para finalizar pedidos e garantir a segurança fiscal, é necessário fazer login ou criar sua conta.
                  </p>
                </div>
                <a 
                  href="/my-account"
                  onClick={() => setIsOpen(false)}
                  className="w-full bg-[#C6A15B] hover:bg-[#E6C67C] text-[#0C0A08] py-3 rounded-xl font-bold text-xs uppercase tracking-[0.2em] transition-all shadow-md block text-center cursor-pointer"
                >
                  Entrar ou Cadastrar Conta
                </a>
              </div>
            )}
          </div>
        )}
      </div>
    </>
  );
}