"use client";

import React, { useState, useEffect } from 'react';
import { supabase } from '../../utils/supabase';
import { User } from '@supabase/supabase-js';

const ESTADOS = ['AC', 'AL', 'AP', 'AM', 'BA', 'CE', 'DF', 'ES', 'GO', 'MA', 'MT', 'MS', 'MG', 'PA', 'PB', 'PR', 'PE', 'PI', 'RJ', 'RN', 'RS', 'RO', 'RR', 'SC', 'SP', 'SE', 'TO'];

interface ProfileData {
  nome?: string;
  cpf?: string;
  telefone?: string;
  cep?: string;
  rua?: string;
  numero?: string;
  bairro?: string;
  cidade?: string;
  estado?: string;
  complemento?: string;
}

export default function MyAccount() {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<ProfileData | null>(null);
  const [loading, setLoading] = useState(true);
  
  const [isLogin, setIsLogin] = useState(true);
  const [isForgotPassword, setIsForgotPassword] = useState(false);
  const [formData, setFormData] = useState({ email: "", senha: "", nome: "", cpf: "", telefone: "" });
  
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");
  const [isRecoveryFlow, setIsRecoveryFlow] = useState(false);
  const [passwords, setPasswords] = useState({ novaSenha: "", confirmaSenha: "" });

  const [activeTab, setActiveTab] = useState('pessoal');
  const [isEditing, setIsEditing] = useState(false);
  const [saving, setSaving] = useState(false);

  const fetchProfile = async (userId: string) => {
    const { data: perfil } = await supabase
      .from('perfis')
      .select('*')
      .eq('id', userId)
      .single();

    if (perfil) {
      setProfile(perfil);
    } else {
      setProfile({ nome: "", cpf: "", telefone: "", cep: "", rua: "", numero: "", bairro: "", cidade: "", estado: "", complemento: "" });
    }
  };

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (event === 'PASSWORD_RECOVERY') {
        setIsRecoveryFlow(true);
        setActiveTab('pessoal');
        setIsEditing(true);
      }

      if (session?.user) {
        setUser(session.user);
        await fetchProfile(session.user.id);
      } else {
        setUser(null);
        setProfile(null);
      }
      setLoading(false);
    });

    const checkSession = async () => {
      const { data } = await supabase.auth.getSession();
      if (data.session?.user) {
        setUser(data.session.user);
        await fetchProfile(data.session.user.id);
      }
      setLoading(false);
    };
    checkSession();

    return () => subscription.unsubscribe();
  }, []);

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setSuccessMsg("");

    if (isLogin) {
      const { error } = await supabase.auth.signInWithPassword({ email: formData.email, password: formData.senha });
      if (error) {
        setErrorMsg(error.message === "Invalid login credentials" ? "E-mail ou senha incorretos." : error.message);
      } else {
        window.location.reload();
      }
    } else {
      if (!formData.cpf || formData.cpf.length < 11) {
        setErrorMsg("Por favor, digite um CPF válido com 11 dígitos.");
        return;
      }

      const { data, error } = await supabase.auth.signUp({ 
        email: formData.email, 
        password: formData.senha, 
        options: { data: { nome: formData.nome } } 
      });

      if (error) {
        setErrorMsg(error.message);
        return;
      }

      if (data.user) {
        const { error: profileError } = await supabase.from('perfis').upsert([{ 
          id: data.user.id, 
          nome: formData.nome, 
          cpf: formData.cpf, 
          telefone: formData.telefone 
        }]);

        if (profileError) {
          if (profileError.message?.includes('duplicate key') || profileError.message?.includes('perfis_cpf_key')) {
            setErrorMsg("Este CPF já está cadastrado em outra conta!");
          } else {
            setErrorMsg("Erro ao salvar perfil: " + profileError.message);
          }
          return;
        }

        setSuccessMsg("Cadastro realizado com sucesso! Você já está logado.");
        await fetchProfile(data.user.id);
        setUser(data.user);
      }
    }
  };

  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setSuccessMsg("");

    if (!formData.email) {
      setErrorMsg("Digite seu e-mail no campo acima primeiro.");
      return;
    }
    const { error } = await supabase.auth.resetPasswordForEmail(formData.email, {
      redirectTo: window.location.origin + '/my-account',
    });
    if (error) {
      setErrorMsg(error.message);
    } else {
      setSuccessMsg("E-mail de recuperação enviado! Verifique sua caixa de entrada.");
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setSuccessMsg("");
    setSaving(true);

    if (!user) return;

    const { error } = await supabase.from('perfis').upsert({ id: user.id, ...profile });
    if (error) {
      setSaving(false);
      setErrorMsg(error.message?.includes('duplicate') ? "Este CPF já pertence a outro usuário." : error.message);
      return;
    }

    if (passwords.novaSenha) {
      if (passwords.novaSenha !== passwords.confirmaSenha) {
        setSaving(false);
        setErrorMsg("As senhas informadas não coincidem.");
        return;
      }
      if (passwords.novaSenha.length < 6) {
        setSaving(false);
        setErrorMsg("A nova senha deve ter pelo menos 6 caracteres.");
        return;
      }
      const { error: passError } = await supabase.auth.updateUser({ password: passwords.novaSenha });
      if (passError) {
        setSaving(false);
        setErrorMsg(passError.message);
        return;
      }
    }

    setSaving(false);
    setIsRecoveryFlow(false);
    setSuccessMsg("Alterações salvas com sucesso!");
    setPasswords({ novaSenha: "", confirmaSenha: "" });
    setIsEditing(false);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0C0A08] flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-10 h-10 border-4 border-[#C6A15B] border-t-transparent rounded-full animate-spin"></div>
          <p className="text-xs font-medium text-[#EDE3CE] tracking-[0.2em] uppercase">Carregando painel...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <main className="min-h-screen bg-[#0C0A08] text-[#EDE3CE] pt-36 pb-24 px-6 flex items-center justify-center">
        <div className="w-full max-w-md bg-[#171310] border border-[#2E2820] p-8 sm:p-10 shadow-2xl relative space-y-8">
          
            <div className="absolute top-2 left-2 w-3 h-3 border-t border-l border-[#8A6B34]"></div>
            <div className="absolute top-2 right-2 w-3 h-3 border-t border-r border-[#8A6B34]"></div>
            <div className="absolute bottom-2 left-2 w-3 h-3 border-b border-l border-[#8A6B34]"></div>
            <div className="absolute bottom-2 right-2 w-3 h-3 border-b border-r border-[#8A6B34]"></div>

          <div className="text-center space-y-3">
            <div className="inline-flex items-center justify-center gap-2">
              <span className="w-6 h-px bg-[#8A6B34]"></span>
              <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#C6A15B]">AG FOUNDER TCG</span>
              <span className="w-6 h-px bg-[#8A6B34]"></span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-wider text-[#EDE3CE]" style={{ fontFamily: 'Cinzel, serif' }}>
              {isForgotPassword ? "RECUPERAR SENHA" : (isLogin ? "ÁREA DO COLECIONADOR" : "NOVO CADASTRO")}
            </h2>
            <p className="text-xs text-[#9C9486] tracking-wide">
              {isForgotPassword ? "Informe seu e-mail para receber as instruções." : (isLogin ? "Entre para gerenciar suas cartas e pedidos." : "Cadastre-se com seu CPF para garantir exclusividade.")}
            </p>
          </div>

          {errorMsg && (
            <div className="p-4 bg-[#9E2B25]/20 border border-[#9E2B25]/50 text-[#F6DBD8] rounded-md text-xs font-medium leading-relaxed flex items-center gap-3">
              <span>⚠️</span>
              <span>{errorMsg}</span>
            </div>
          )}
          {successMsg && (
            <div className="p-4 bg-emerald-950/40 border border-emerald-800/60 text-emerald-300 rounded-md text-xs font-medium leading-relaxed flex items-center gap-3">
              <span>✅</span>
              <span>{successMsg}</span>
            </div>
          )}

          {!isForgotPassword ? (
            <form onSubmit={handleAuth} className="space-y-4">
              {!isLogin && (
                <>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-semibold text-[#8A6B34] uppercase tracking-[0.2em] ml-1">Nome Completo</label>
                    <input placeholder="Ex: João da Silva" value={formData.nome} onChange={e => setFormData({...formData, nome: e.target.value})} required className="w-full px-4 py-3 rounded-md border border-[#2E2820] bg-[#0C0A08] text-sm text-[#EDE3CE] focus:outline-none focus:border-[#C6A15B] transition-all" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-semibold text-[#8A6B34] uppercase tracking-[0.2em] ml-1">CPF (Obrigatório)</label>
                    <input maxLength={11} placeholder="Somente números (11 dígitos)" value={formData.cpf} onChange={e => setFormData({...formData, cpf: e.target.value})} required className="w-full px-4 py-3 rounded-md border border-[#2E2820] bg-[#0C0A08] text-sm text-[#EDE3CE] font-mono focus:outline-none focus:border-[#C6A15B] transition-all" />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-semibold text-[#8A6B34] uppercase tracking-[0.2em] ml-1">Telefone com DDD</label>
                    <input maxLength={11} placeholder="Ex: 51999999999" value={formData.telefone} onChange={e => setFormData({...formData, telefone: e.target.value})} className="w-full px-4 py-3 rounded-md border border-[#2E2820] bg-[#0C0A08] text-sm text-[#EDE3CE] font-mono focus:outline-none focus:border-[#C6A15B] transition-all" />
                  </div>
                </>
              )}
              <div className="space-y-1.5">
                <label className="text-[10px] font-semibold text-[#8A6B34] uppercase tracking-[0.2em] ml-1">E-mail</label>
                <input type="email" placeholder="seu@email.com" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} required className="w-full px-4 py-3 rounded-md border border-[#2E2820] bg-[#0C0A08] text-sm text-[#EDE3CE] focus:outline-none focus:border-[#C6A15B] transition-all" />
              </div>
              <div className="space-y-1.5">
                <label className="text-[10px] font-semibold text-[#8A6B34] uppercase tracking-[0.2em] ml-1">Senha</label>
                <input type="password" placeholder="••••••••" value={formData.senha} onChange={e => setFormData({...formData, senha: e.target.value})} required className="w-full px-4 py-3 rounded-md border border-[#2E2820] bg-[#0C0A08] text-sm text-[#EDE3CE] focus:outline-none focus:border-[#C6A15B] transition-all" />
              </div>
              
              <button type="submit" className="w-full bg-[#C6A15B] hover:bg-[#E6C67C] text-[#0C0A08] py-3.5 rounded-md font-bold text-xs uppercase tracking-[0.2em] transition-all cursor-pointer mt-4 shadow-md">
                {isLogin ? "Acessar Conta" : "Finalizar Cadastro"}
              </button>
            </form>
          ) : (
            <form onSubmit={handleForgotPassword} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-[10px] font-semibold text-[#8A6B34] uppercase tracking-[0.2em] ml-1">E-mail Cadastrado</label>
                <input type="email" placeholder="seu@email.com" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} required className="w-full px-4 py-3 rounded-md border border-[#2E2820] bg-[#0C0A08] text-sm text-[#EDE3CE] focus:outline-none focus:border-[#C6A15B] transition-all" />
              </div>
              <button type="submit" className="w-full bg-[#C6A15B] hover:bg-[#E6C67C] text-[#0C0A08] py-3.5 rounded-md font-bold text-xs uppercase tracking-[0.2em] transition-all cursor-pointer mt-4 shadow-md">
                Enviar E-mail de Recuperação
              </button>
            </form>
          )}

          <div className="flex flex-col gap-2.5 text-center text-xs pt-4 border-t border-[#2E2820]">
            {isLogin && !isForgotPassword && (
              <button onClick={() => { setIsForgotPassword(true); setErrorMsg(""); setSuccessMsg(""); }} className="text-[#C6A15B] hover:underline font-medium tracking-wide cursor-pointer">
                Esqueceu sua senha?
              </button>
            )}
            {isForgotPassword && (
              <button onClick={() => { setIsForgotPassword(false); setErrorMsg(""); setSuccessMsg(""); }} className="text-[#9C9486] hover:text-[#EDE3CE] cursor-pointer">
                Voltar para o Login
              </button>
            )}
            {!isForgotPassword && (
              <button onClick={() => { setIsLogin(!isLogin); setErrorMsg(""); setSuccessMsg(""); }} className="text-[#9C9486] hover:text-[#EDE3CE] cursor-pointer">
                {isLogin ? "Não tem uma conta? Cadastre-se" : "Já tem conta? Faça login"}
              </button>
            )}
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#0C0A08] text-[#EDE3CE] pt-36 pb-24 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-8">
        
        {}
        <aside className="w-full md:w-72 space-y-2 flex flex-col">
          <div className="bg-[#171310] border border-[#2E2820] p-6 shadow-xl space-y-6 relative">
            <div className="absolute top-2 left-2 w-2 h-2 border-t border-l border-[#8A6B34]"></div>
            <div className="absolute bottom-2 right-2 w-2 h-2 border-b border-r border-[#8A6B34]"></div>

            <div className="flex items-center gap-3.5 pb-4 border-b border-[#2E2820]">
              <div className="w-12 h-12 rounded bg-[#0C0A08] border border-[#8A6B34] text-[#C6A15B] flex items-center justify-center font-bold text-lg shadow-md" style={{ fontFamily: 'Cinzel, serif' }}>
                {profile?.nome ? profile.nome.charAt(0).toUpperCase() : "A"}
              </div>
              <div className="overflow-hidden">
                <p className="text-[10px] uppercase font-bold tracking-widest text-[#8A6B34]">Colecionador</p>
                <p className="font-semibold text-[#EDE3CE] truncate text-sm">{profile?.nome || "Membro VIP"}</p>
                <p className="text-[11px] text-[#9C9486] truncate font-mono mt-0.5">{user?.email}</p>
              </div>
            </div>

            <nav className="space-y-1.5">
              {[
                { id: 'pessoal', label: 'Dados Pessoais', icon: '👤' },
                { id: 'endereco', label: 'Endereço de Entrega', icon: '📍' },
                { id: 'pedidos', label: 'Meus Pedidos', icon: '📦' }
              ].map(tab => (
                <button 
                  key={tab.id} 
                  onClick={() => { setActiveTab(tab.id); setIsEditing(false); setErrorMsg(""); setSuccessMsg(""); }} 
                  className={`w-full text-left px-4 py-3 rounded font-medium text-xs uppercase tracking-wider transition-all duration-200 flex items-center gap-3 cursor-pointer ${
                    activeTab === tab.id 
                      ? 'bg-[#C6A15B] text-[#0C0A08] font-bold shadow-md' 
                      : 'text-[#9C9486] hover:bg-[#2E2820]/50 hover:text-[#EDE3CE]'
                  }`}
                >
                  <span className="text-base">{tab.icon}</span>
                  <span>{tab.label}</span>
                </button>
              ))}
            </nav>

            <div className="pt-4 border-t border-[#2E2820]">
              <button 
                onClick={() => { supabase.auth.signOut(); window.location.reload(); }} 
                className="w-full text-left px-4 py-3 text-[#F6DBD8] hover:bg-[#9E2B25]/20 rounded font-semibold text-xs uppercase tracking-wider flex items-center gap-3 transition-colors cursor-pointer"
              >
                <span>🚪</span>
                <span>Sair da Conta</span>
              </button>
            </div>
          </div>
        </aside>

        <div className="flex-1 bg-[#171310] border border-[#2E2820] shadow-2xl p-8 sm:p-10 space-y-8 relative">
          <div className="absolute top-2 left-2 w-2 h-2 border-t border-l border-[#8A6B34]"></div>
          <div className="absolute bottom-2 right-2 w-2 h-2 border-b border-r border-[#8A6B34]"></div>

          {errorMsg && (
            <div className="p-4 bg-[#9E2B25]/20 border border-[#9E2B25]/50 text-[#F6DBD8] rounded-md text-xs font-medium leading-relaxed flex items-center gap-3">
              <span>⚠️</span>
              <span>{errorMsg}</span>
            </div>
          )}
          {successMsg && (
            <div className="p-4 bg-emerald-950/40 border border-emerald-800/60 text-emerald-300 rounded-md text-xs font-medium leading-relaxed flex items-center gap-3">
              <span>✅</span>
              <span>{successMsg}</span>
            </div>
          )}

          {isRecoveryFlow && (
            <div className="p-4 bg-[#C6A15B]/10 border border-[#C6A15B]/40 text-[#EDE3CE] rounded-md text-xs sm:text-sm font-medium leading-relaxed flex items-center gap-3">
              <span className="text-lg">🔑</span>
              <div>
                <strong className="text-[#C6A15B]">Modo de Redefinição Ativo:</strong> Digite sua nova senha nos campos abaixo e clique em <strong className="text-[#C6A15B]">Salvar Alterações</strong>.
              </div>
            </div>
          )}

          <div className="flex justify-between items-center pb-6 border-b border-[#2E2820]">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-[#EDE3CE] tracking-wider uppercase" style={{ fontFamily: 'Cinzel, serif' }}>
                {activeTab === 'pessoal' ? 'Dados Pessoais' : activeTab === 'endereco' ? 'Endereço de Entrega' : 'Meus Pedidos'}
              </h2>
              <p className="text-xs text-[#9C9486] mt-1">Gerencie as informações da sua conta AG Founder TCG.</p>
            </div>
            {!isEditing && activeTab !== 'pedidos' && (
              <button 
                onClick={() => { setIsEditing(true); setErrorMsg(""); setSuccessMsg(""); }} 
                className="bg-[#0C0A08] hover:bg-[#2E2820] border border-[#8A6B34] text-[#C6A15B] text-[10px] font-bold px-5 py-2.5 rounded uppercase tracking-widest transition-all cursor-pointer shadow-sm"
              >
                Editar Dados
              </button>
            )}
          </div>

          {!isEditing ? (
             <div className="grid gap-6 animate-fadeIn">
              {activeTab === 'pessoal' && (
                <div className="grid gap-6">
                  <div className="bg-[#0C0A08] p-5 rounded border border-[#2E2820]">
                    <p className="text-[10px] text-[#8A6B34] uppercase font-bold tracking-[0.2em] mb-1">Nome Completo</p>
                    <p className="font-semibold text-lg text-[#EDE3CE]">{profile?.nome || "---"}</p>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="bg-[#0C0A08] p-5 rounded border border-[#2E2820]">
                      <p className="text-[10px] text-[#8A6B34] uppercase font-bold tracking-[0.2em] mb-1">CPF Cadastrado</p>
                      <p className="font-semibold text-base text-[#EDE3CE] font-mono">{profile?.cpf || "---"}</p>
                    </div>
                    <div className="bg-[#0C0A08] p-5 rounded border border-[#2E2820]">
                      <p className="text-[10px] text-[#8A6B34] uppercase font-bold tracking-[0.2em] mb-1">Telefone / WhatsApp</p>
                      <p className="font-semibold text-base text-[#EDE3CE] font-mono">{profile?.telefone || "---"}</p>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'endereco' && (
                <div className="grid gap-6">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="bg-[#0C0A08] p-5 rounded border border-[#2E2820]">
                      <p className="text-[10px] text-[#8A6B34] uppercase font-bold tracking-[0.2em] mb-1">CEP</p>
                      <p className="font-semibold text-[#EDE3CE] font-mono">{profile?.cep || "---"}</p>
                    </div>
                    <div className="sm:col-span-2 bg-[#0C0A08] p-5 rounded border border-[#2E2820]">
                      <p className="text-[10px] text-[#8A6B34] uppercase font-bold tracking-[0.2em] mb-1">Rua / Logradouro</p>
                      <p className="font-semibold text-[#EDE3CE]">{profile?.rua || "---"}</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    <div className="bg-[#0C0A08] p-5 rounded border border-[#2E2820]">
                      <p className="text-[10px] text-[#8A6B34] uppercase font-bold tracking-[0.2em] mb-1">Número</p>
                      <p className="font-semibold text-[#EDE3CE]">{profile?.numero || "---"}</p>
                    </div>
                    <div className="bg-[#0C0A08] p-5 rounded border border-[#2E2820]">
                      <p className="text-[10px] text-[#8A6B34] uppercase font-bold tracking-[0.2em] mb-1">Bairro</p>
                      <p className="font-semibold text-[#EDE3CE]">{profile?.bairro || "---"}</p>
                    </div>
                    <div className="bg-[#0C0A08] p-5 rounded border border-[#2E2820]">
                      <p className="text-[10px] text-[#8A6B34] uppercase font-bold tracking-[0.2em] mb-1">Cidade</p>
                      <p className="font-semibold text-[#EDE3CE]">{profile?.cidade || "---"}</p>
                    </div>
                    <div className="bg-[#0C0A08] p-5 rounded border border-[#2E2820]">
                      <p className="text-[10px] text-[#8A6B34] uppercase font-bold tracking-[0.2em] mb-1">Estado</p>
                      <p className="font-semibold text-[#EDE3CE]">{profile?.estado || "---"}</p>
                    </div>
                  </div>
                  <div className="bg-[#0C0A08] p-5 rounded border border-[#2E2820]">
                    <p className="text-[10px] text-[#8A6B34] uppercase font-bold tracking-[0.2em] mb-1">Complemento</p>
                    <p className="font-semibold text-[#EDE3CE]">{profile?.complemento || "Nenhum complemento informado."}</p>
                  </div>
                </div>
              )}

              {activeTab === 'pedidos' && (
                <div className="text-center py-16 space-y-3 bg-[#0C0A08] rounded border border-[#2E2820]">
                  <span className="text-3xl">🏷️</span>
                  <p className="font-semibold text-[#EDE3CE]">Nenhum pedido realizado ainda.</p>
                  <p className="text-xs text-[#9C9486] max-w-xs mx-auto">Suas compras e arremates em leilões aparecerão aqui assim que forem confirmados.</p>
                </div>
              )}
             </div>
          ) : (
            <form onSubmit={handleSave} className="space-y-6 animate-fadeIn">
              {activeTab === 'pessoal' && (
                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-semibold text-[#8A6B34] uppercase tracking-[0.2em] ml-1">Nome Completo</label>
                    <input placeholder="Nome" value={profile?.nome || ""} onChange={e => setProfile({...profile, nome: e.target.value})} className="w-full px-4 py-3 rounded border border-[#2E2820] bg-[#0C0A08] text-sm text-[#EDE3CE] focus:outline-none focus:border-[#C6A15B] font-medium" />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-semibold text-[#8A6B34] uppercase tracking-[0.2em] ml-1">CPF</label>
                      <input maxLength={11} placeholder="CPF" value={profile?.cpf || ""} onChange={e => setProfile({...profile, cpf: e.target.value})} className="w-full px-4 py-3 rounded border border-[#2E2820] bg-[#0C0A08] text-sm text-[#EDE3CE] font-mono focus:outline-none focus:border-[#C6A15B] font-medium" />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-semibold text-[#8A6B34] uppercase tracking-[0.2em] ml-1">Telefone</label>
                      <input maxLength={11} placeholder="Telefone" value={profile?.telefone || ""} onChange={e => setProfile({...profile, telefone: e.target.value})} className="w-full px-4 py-3 rounded border border-[#2E2820] bg-[#0C0A08] text-sm text-[#EDE3CE] font-mono focus:outline-none focus:border-[#C6A15B] font-medium" />
                    </div>
                  </div>

                  <div className="pt-6 border-t border-[#2E2820] space-y-4">
                    <h3 className="font-bold text-sm text-[#EDE3CE] uppercase tracking-wider">Alterar Senha de Acesso</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <input type="password" placeholder="Nova Senha" value={passwords.novaSenha} onChange={e => setPasswords({...passwords, novaSenha: e.target.value})} className="w-full px-4 py-3 rounded border border-[#2E2820] bg-[#0C0A08] text-sm text-[#EDE3CE] focus:outline-none focus:border-[#C6A15B]" />
                      <input type="password" placeholder="Confirmar Nova Senha" value={passwords.confirmaSenha} onChange={e => setPasswords({...passwords, confirmaSenha: e.target.value})} className="w-full px-4 py-3 rounded border border-[#2E2820] bg-[#0C0A08] text-sm text-[#EDE3CE] focus:outline-none focus:border-[#C6A15B]" />
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'endereco' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-semibold text-[#8A6B34] uppercase tracking-[0.2em] ml-1">CEP</label>
                      <input maxLength={8} placeholder="CEP" value={profile?.cep || ""} onChange={e => setProfile({...profile, cep: e.target.value})} className="w-full px-4 py-3 rounded border border-[#2E2820] bg-[#0C0A08] text-sm text-[#EDE3CE] font-mono focus:outline-none focus:border-[#C6A15B]" />
                    </div>
                    <div className="sm:col-span-2 space-y-1.5">
                      <label className="text-[10px] font-semibold text-[#8A6B34] uppercase tracking-[0.2em] ml-1">Rua / Logradouro</label>
                      <input placeholder="Rua" value={profile?.rua || ""} onChange={e => setProfile({...profile, rua: e.target.value})} className="w-full px-4 py-3 rounded border border-[#2E2820] bg-[#0C0A08] text-sm text-[#EDE3CE] focus:outline-none focus:border-[#C6A15B]" />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-semibold text-[#8A6B34] uppercase tracking-[0.2em] ml-1">Número</label>
                      <input placeholder="Nº" value={profile?.numero || ""} onChange={e => setProfile({...profile, numero: e.target.value})} className="w-full px-4 py-3 rounded border border-[#2E2820] bg-[#0C0A08] text-sm text-[#EDE3CE] focus:outline-none focus:border-[#C6A15B]" />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-semibold text-[#8A6B34] uppercase tracking-[0.2em] ml-1">Bairro</label>
                      <input placeholder="Bairro" value={profile?.bairro || ""} onChange={e => setProfile({...profile, bairro: e.target.value})} className="w-full px-4 py-3 rounded border border-[#2E2820] bg-[#0C0A08] text-sm text-[#EDE3CE] focus:outline-none focus:border-[#C6A15B]" />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-semibold text-[#8A6B34] uppercase tracking-[0.2em] ml-1">Cidade</label>
                      <input placeholder="Cidade" value={profile?.cidade || ""} onChange={e => setProfile({...profile, cidade: e.target.value})} className="w-full px-4 py-3 rounded border border-[#2E2820] bg-[#0C0A08] text-sm text-[#EDE3CE] focus:outline-none focus:border-[#C6A15B]" />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-semibold text-[#8A6B34] uppercase tracking-[0.2em] ml-1">Estado</label>
                      <select value={profile?.estado || ""} onChange={e => setProfile({...profile, estado: e.target.value})} className="w-full px-4 py-3 rounded border border-[#2E2820] bg-[#0C0A08] text-sm text-[#EDE3CE] focus:outline-none focus:border-[#C6A15B]">
                          <option value="">UF</option>
                          {ESTADOS.map(uf => <option key={uf} value={uf} className="bg-[#171310]">{uf}</option>)}
                      </select>
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-semibold text-[#8A6B34] uppercase tracking-[0.2em] ml-1">Complemento</label>
                    <input placeholder="Apto, Bloco, Referência..." value={profile?.complemento || ""} onChange={e => setProfile({...profile, complemento: e.target.value})} className="w-full px-4 py-3 rounded border border-[#2E2820] bg-[#0C0A08] text-sm text-[#EDE3CE] focus:outline-none focus:border-[#C6A15B]" />
                  </div>
                </div>
              )}

              <div className="flex flex-col sm:flex-row gap-4 pt-4 border-t border-[#2E2820]">
                <button type="submit" className="bg-[#C6A15B] hover:bg-[#E6C67C] text-[#0C0A08] px-8 py-3.5 rounded font-bold text-xs uppercase tracking-[0.2em] transition-all shadow-md cursor-pointer">
                  {saving ? "Salvando..." : "Salvar Alterações"}
                </button>
                <button type="button" onClick={() => { setIsEditing(false); setErrorMsg(""); setSuccessMsg(""); }} className="bg-[#0C0A08] hover:bg-[#2E2820] border border-[#2E2820] text-[#EDE3CE] px-8 py-3.5 rounded font-bold text-xs uppercase tracking-[0.2em] transition-all cursor-pointer">
                  Cancelar
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </main>
  );
}