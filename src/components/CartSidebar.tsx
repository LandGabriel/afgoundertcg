"use client";
import { useCart } from '../context/CartContext';

export default function CartSidebar() {
  const { cart, removeFromCart, isOpen, setIsOpen } = useCart();

  const total = cart.reduce((acc, item) => {
    const valor = parseFloat(item.price.replace('R$', '').replace('.', '').replace(',', '.'));
    return acc + valor;
  }, 0);

  return (
    <>
      {}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-[#0C0A08]/70 backdrop-blur-sm z-[9998] transition-opacity" 
          onClick={() => setIsOpen(false)} 
        />
      )}
      
      {}
      <div 
        className={`fixed top-0 right-0 h-full w-full sm:w-96 bg-[#171310] text-[#EDE3CE] shadow-2xl z-[9999] transform transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        } flex flex-col border-l border-[#2E2820]`}
      >
        {/* Header */}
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

        {/* Items List */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {cart.length === 0 ? (
            <div className="text-center py-24 space-y-3">
              <span className="text-3xl text-[#8A6B34]">📦</span>
              <p className="text-sm text-[#9C9486] font-medium tracking-wide">Seu carrinho está vazio.</p>
              <p className="text-[11px] text-[#9C9486]/60">Explore nossas cartas e produtos selados para iniciar sua pilha.</p>
            </div>
          ) : (
            cart.map((item, index) => (
              <div key={index} className="flex justify-between items-start bg-[#0C0A08] border border-[#2E2820] p-4 rounded-xl shadow-sm">
                <div className="space-y-1">
                  <p className="font-bold text-sm text-[#EDE3CE] leading-snug" style={{ fontFamily: 'Cinzel, serif' }}>{item.title}</p>
                  <p className="text-xs font-bold text-[#C6A15B] tracking-wide">{item.price}</p>
                </div>
                <button 
                  onClick={() => removeFromCart(item.cartId)} 
                  className="text-[#9E2B25] hover:text-red-400 text-[10px] uppercase font-bold tracking-widest ml-4 cursor-pointer transition-colors"
                >
                  Remover
                </button>
              </div>
            ))
          )}
        </div>

        {/* Footer / Checkout */}
        {cart.length > 0 && (
          <div className="p-6 border-t border-[#2E2820] bg-[#0C0A08] space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-xs uppercase tracking-[0.2em] text-[#8A6B34] font-bold">Total do Acervo</span>
              <span className="text-xl font-bold text-[#C6A15B] font-mono">
                R$ {total.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
              </span>
            </div>
            
            <button 
              onClick={() => {
                const mensagem = cart.map(item => `• ${item.title} (${item.price})`).join('%0A');
                const texto = `Olá! Gostaria de finalizar meu pedido AG FOUNDER TCG:%0A%0A${mensagem}%0A%0ATotal: R$ ${total.toFixed(2).replace('.', ',')}`;
                window.open(`https://wa.me/5551991016371?text=${texto}`, '_blank');
              }}
              className="w-full bg-[#25D366] hover:bg-[#20bd5a] text-white py-3.5 rounded-xl font-bold text-xs uppercase tracking-[0.2em] transition-all shadow-md cursor-pointer flex items-center justify-center gap-2"
            >
              <span>💬</span> Finalizar no WhatsApp
            </button>
          </div>
        )}
      </div>
    </>
  );
}