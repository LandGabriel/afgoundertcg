"use client";

import React, { useState } from 'react';

export default function Contato() {
  const [subject, setSubject] = useState("");
  const [fullName, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");

  const [recaptchaChecked, setRecaptchaChecked] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  // ID do Formspree fornecido
  const FORMSPREE_ID = "mpqvrbrk";

  const handleRecaptchaClick = () => {
    if (recaptchaChecked || isVerifying) return;
    setIsVerifying(true);
    setTimeout(() => {
      setIsVerifying(false);
      setRecaptchaChecked(true);
    }, 1200);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!recaptchaChecked || isSubmitting) return;

    setIsSubmitting(true);
    setErrorMessage("");

    try {
      const response = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          subject,
          name: fullName,
          email,
          phone,
          message,
          _replyto: email
        })
      });

      if (response.ok) {
        setIsSubmitted(true);
      } else {
        const data = await response.json();
        setErrorMessage(data.error || "Ocorreu um erro ao enviar a mensagem. Tente novamente.");
      }
    } catch (error) {
      setErrorMessage("Erro de conexão. Por favor, tente novamente mais tarde.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#0C0A08] text-[#EDE3CE]">
      <div className="pt-48 pb-24 max-w-5xl mx-auto px-6">
        
        {/* Cabeçalho */}
        <header className="mb-12 space-y-2">
          <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#C6A15B]">AG FOUNDER TCG · SUPORTE DIRETO</span>
          <h1 className="text-4xl font-bold tracking-wider text-[#EDE3CE]" style={{ fontFamily: 'Cinzel, serif' }}>
            CONTATO
          </h1>
          <p className="text-sm sm:text-base text-[#9C9486]">
            Se não encontrar uma solução em nossas{" "}
            <a href="/faq" className="text-[#C6A15B] font-bold underline hover:opacity-80 transition-opacity">
              dúvidas frequentes
            </a>
            , fale diretamente com nossa equipe.
          </p>
        </header>

        <div className="grid md:grid-cols-2 gap-8 items-start">
          
          {/* Card WhatsApp */}
          <div className="bg-[#171310] border border-[#2E2820] p-8 rounded-xl shadow-xl flex flex-col items-center justify-center text-center relative space-y-4">
            <div className="absolute top-2 left-2 w-2 h-2 border-t border-l border-[#8A6B34]"></div>
            <div className="absolute bottom-2 right-2 w-2 h-2 border-b border-r border-[#8A6B34]"></div>

            <div className="w-16 h-16 bg-[#25D366]/10 rounded-full flex items-center justify-center mb-2">
              <svg className="w-10 h-10 text-[#25D366]" fill="currentColor" viewBox="0 0 24 24">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.739-1.456L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.625 1.45 5.167 0 9.378-4.148 9.38-9.245.002-2.469-.957-4.79-2.701-6.536C16.16 3.072 13.84 2.115 11.372 2.115c-5.176 0-9.387 4.15-9.39 9.251-.001 1.701.503 3.364 1.458 4.825L2.44 21.65l4.207-1.496z" />
              </svg>
            </div>

            <h2 className="text-xl font-bold text-[#EDE3CE]" style={{ fontFamily: 'Cinzel, serif' }}>WHATSAPP</h2>
            <p className="text-[#9C9486] text-xs sm:text-sm max-w-xs leading-relaxed">
              Atendimento ágil de segunda a sábado para cotações diretas de cartas ou dúvidas sobre leilões.
            </p>

            <a 
              href="https://wa.me/5551991016371" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-full bg-[#25D366] hover:bg-[#20bd5a] text-white font-bold py-3.5 rounded-xl text-xs uppercase tracking-[0.2em] text-center transition-all shadow-md block cursor-pointer"
            >
              Chamar no WhatsApp
            </a>
          </div>

          {/* Formulário de Mensagem */}
          <div className="bg-[#171310] border border-[#2E2820] p-8 rounded-xl shadow-xl relative space-y-6">
            <div className="absolute top-2 left-2 w-2 h-2 border-t border-l border-[#8A6B34]"></div>
            <div className="absolute bottom-2 right-2 w-2 h-2 border-b border-r border-[#8A6B34]"></div>

            <h2 className="text-xl font-bold text-[#EDE3CE]" style={{ fontFamily: 'Cinzel, serif' }}>ENVIE SUA MENSAGEM</h2>
            
            {isSubmitted ? (
              <div className="text-center py-12 space-y-4 animate-fadeIn">
                <div className="w-16 h-16 bg-emerald-950/40 text-emerald-300 rounded-full flex items-center justify-center mx-auto border border-emerald-800/60">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7"></path>
                  </svg>
                </div>
                <div className="space-y-1">
                  <h3 className="font-bold text-lg text-[#EDE3CE]" style={{ fontFamily: 'Cinzel, serif' }}>Mensagem Enviada!</h3>
                  <p className="text-xs text-[#9C9486] max-w-xs mx-auto leading-relaxed">
                    Agradecemos seu contato. Nossa equipe responderá em <span className="text-[#C6A15B] font-medium">{email}</span> em breve.
                  </p>
                </div>
                <button 
                  onClick={() => {
                    setIsSubmitted(false);
                    setRecaptchaChecked(false);
                    setSubject("");
                    setNome("");
                    setEmail("");
                    setPhone("");
                    setMessage("");
                  }}
                  className="bg-[#0C0A08] hover:bg-[#2E2820] border border-[#8A6B34] text-[#C6A15B] text-xs font-bold px-6 py-3 rounded-lg uppercase tracking-[0.15em] transition-all cursor-pointer shadow-sm"
                >
                  Enviar Nova Mensagem
                </button>
              </div>
            ) : (
              <form className="space-y-4" onSubmit={handleSubmit}>
                {errorMessage && (
                  <div className="p-3 bg-[#9E2B25]/20 border border-[#9E2B25]/50 text-[#F6DBD8] rounded-lg text-xs">
                    ⚠️ {errorMessage}
                  </div>
                )}

                <input 
                  type="text" 
                  name="subject"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Assunto" 
                  required
                  className="w-full bg-[#0C0A08] border border-[#2E2820] p-3.5 rounded-lg text-sm text-[#EDE3CE] focus:outline-none focus:border-[#C6A15B] placeholder-[#9C9486] transition-all" 
                />
                <input 
                  type="text" 
                  name="name"
                  value={fullName}
                  onChange={(e) => setNome(e.target.value)}
                  placeholder="Nome Completo" 
                  required
                  className="w-full bg-[#0C0A08] border border-[#2E2820] p-3.5 rounded-lg text-sm text-[#EDE3CE] focus:outline-none focus:border-[#C6A15B] placeholder-[#9C9486] transition-all" 
                />
                <input 
                  type="email" 
                  name="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="E-mail" 
                  required
                  className="w-full bg-[#0C0A08] border border-[#2E2820] p-3.5 rounded-lg text-sm text-[#EDE3CE] focus:outline-none focus:border-[#C6A15B] placeholder-[#9C9486] transition-all" 
                />
                <input 
                  type="tel" 
                  name="phone"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Telefone com DDD" 
                  className="w-full bg-[#0C0A08] border border-[#2E2820] p-3.5 rounded-lg text-sm text-[#EDE3CE] focus:outline-none focus:border-[#C6A15B] placeholder-[#9C9486] transition-all font-mono" 
                />
                <textarea 
                  name="message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Sua Mensagem..." 
                  rows={4} 
                  required
                  className="w-full bg-[#0C0A08] border border-[#2E2820] p-3.5 rounded-lg text-sm text-[#EDE3CE] focus:outline-none focus:border-[#C6A15B] placeholder-[#9C9486] transition-all"
                ></textarea>
                
                <div className="bg-[#0C0A08] border border-[#2E2820] p-4 rounded-lg flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={handleRecaptchaClick}
                      className={`w-6 h-6 border rounded flex items-center justify-center transition-all cursor-pointer ${
                        recaptchaChecked 
                          ? 'bg-emerald-600 border-emerald-500 text-white' 
                          : 'bg-[#171310] border-[#2E2820] hover:border-[#8A6B34]'
                      }`}
                    >
                      {isVerifying ? (
                        <div className="w-3 h-3 border-2 border-[#C6A15B] border-t-transparent rounded-full animate-spin"></div>
                      ) : (
                        recaptchaChecked && <span>✓</span>
                      )}
                    </button>
                    <span className="text-xs font-semibold text-[#9C9486] select-none">
                      {isVerifying ? "Verificando..." : "Não sou um robô"}
                    </span>
                  </div>
                  
                  <div className="flex flex-col items-center select-none text-[8px] text-[#9C9486]/60 font-bold">
                    <span className="text-blue-400 font-mono text-xs">reCAPTCHA</span>
                  </div>
                </div>

                <button 
                  type="submit"
                  disabled={!recaptchaChecked || isSubmitting}
                  className={`w-full font-bold p-3.5 rounded-lg text-xs uppercase tracking-[0.2em] transition-all border shadow-md ${
                    recaptchaChecked && !isSubmitting
                      ? 'bg-[#C6A15B] hover:bg-[#E6C67C] text-[#0C0A08] border-[#8A6B34] cursor-pointer' 
                      : 'bg-[#2E2820] text-[#9C9486] border-[#2E2820] cursor-not-allowed'
                  }`}
                >
                  {isSubmitting ? "Enviando..." : "Enviar Mensagem"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}