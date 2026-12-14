import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Check,
  Copy,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { CartItem, DeliveryMode, PaymentMethod } from '../types/catalog';
import {
  buildWhatsAppOrderMessage,
  buildWhatsAppOrderUrl,
  formatBRL,
} from '../utils/whatsapp';
import { ProductVisual } from './ProductVisual';

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onClearCart: () => void;
}

export function CartDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [deliveryMode, setDeliveryMode] = useState<DeliveryMode>('Entrega');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('Pix');
  const [note, setNote] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const totalUnits = items.reduce((acc, item) => acc + item.quantity, 0);
  const subtotal = items.reduce((acc, item) => acc + item.unitPrice * item.quantity, 0);
  const whatsappUrl = buildWhatsAppOrderUrl(items, subtotal, deliveryMode, paymentMethod, note);

  const handleCopySummary = async () => {
    const summary = buildWhatsAppOrderMessage(
      items,
      subtotal,
      deliveryMode,
      paymentMethod,
      note
    );
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cart-drawer-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/70 backdrop-blur-xs"
          />

          {/* Slide-over Panel */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-md h-full bg-[#130E1A] text-[#FAF8FC] border-l border-white/10 shadow-2xl flex flex-col"
          >
            {/* Drawer Header */}
            <div className="px-5 py-4 border-b border-white/10 flex items-center justify-between gap-4 shrink-0">
              <div>
                <h2
                  id="cart-drawer-title"
                  className="font-editorial text-2xl font-semibold text-[#FAF8FC] leading-none"
                >
                  Sua Sacola
                </h2>
                <p className="text-xs text-[#C6B9D8] mt-1 tabular-nums">
                  {totalUnits === 0
                    ? 'Nenhum item selecionado'
                    : `${totalUnits} ${totalUnits === 1 ? 'produto selecionado' : 'produtos selecionados'}`}
                </p>
              </div>

              <div className="flex items-center gap-2">
                {items.length > 0 && (
                  <button
                    type="button"
                    onClick={onClearCart}
                    className="min-h-[40px] px-2.5 text-xs font-medium text-[#C6B9D8] hover:text-[#FAF8FC] transition-colors cursor-pointer"
                  >
                    Limpar
                  </button>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Fechar sacola"
                  className="w-11 h-11 rounded-xl bg-white/8 hover:bg-white/14 text-[#FAF8FC] flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Drawer Body */}
            <div className="flex-1 overflow-y-auto px-5 py-4">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12 px-4">
                  <div className="w-16 h-16 rounded-2xl bg-[#2B0F47]/70 border border-[#D4AF37]/30 flex items-center justify-center text-[#E6C766]">
                    <ShoppingBag className="w-7 h-7" aria-hidden="true" />
                  </div>
                  <p className="mt-4 font-editorial text-2xl font-semibold text-[#FAF8FC]">
                    Sua sacola está vazia
                  </p>
                  <p className="mt-1.5 text-sm text-[#BDB0CF] max-w-xs leading-relaxed">
                    Explore o catálogo profissional, escolha suas variações e monte seu pedido em poucos toques.
                  </p>
                  <button
                    type="button"
                    onClick={onClose}
                    className="mt-6 min-h-[44px] px-6 py-2.5 rounded-xl bg-[#D4AF37] hover:bg-[#E6C766] text-[#140D1C] text-sm font-semibold transition-colors cursor-pointer"
                  >
                    Explorar produtos
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  {items.map((item) => (
                    <div
                      key={item.key}
                      className="p-3 rounded-2xl bg-[#FAF8FC] text-[#16111D] flex gap-3 shadow-sm"
                    >
                      <div className="w-20 h-20 rounded-xl bg-[#F2EEF6] overflow-hidden shrink-0">
                        <ProductVisual
                          name={item.name}
                          image={item.image}
                          artwork={item.artwork}
                          size="thumb"
                        />
                      </div>

                      <div className="flex-1 min-w-0 flex flex-col">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="text-sm font-semibold text-[#16111D] leading-snug line-clamp-2">
                            {item.name}
                          </h3>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.key)}
                            aria-label={`Remover ${item.name} da sacola`}
                            className="w-8 h-8 -mt-1 -mr-1 rounded-lg text-[#7E7091] hover:text-[#B42318] hover:bg-[#FEE4E2]/60 flex items-center justify-center transition-colors shrink-0 cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" aria-hidden="true" />
                          </button>
                        </div>

                        <p className="text-xs text-[#6C5E80] mt-0.5 truncate">
                          Opção: {item.variantLabel}
                        </p>

                        <div className="mt-auto pt-2.5 flex items-center justify-between gap-2">
                          {/* Stepper */}
                          <div className="inline-flex items-center rounded-lg border border-[#DCD3E8] bg-white">
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(item.key, -1)}
                              aria-label={`Diminuir quantidade de ${item.name}`}
                              className="w-8 h-8 flex items-center justify-center text-[#2B0F47] hover:bg-[#F2EEF6] rounded-l-lg transition-colors cursor-pointer"
                            >
                              <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                            </button>
                            <span className="w-7 text-center text-xs font-bold text-[#16111D] tabular-nums">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(item.key, 1)}
                              aria-label={`Aumentar quantidade de ${item.name}`}
                              className="w-8 h-8 flex items-center justify-center text-[#2B0F47] hover:bg-[#F2EEF6] rounded-r-lg transition-colors cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                            </button>
                          </div>

                          <div className="text-right">
                            <span className="text-sm font-bold text-[#2B0F47] tabular-nums">
                              {formatBRL(item.unitPrice * item.quantity)}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}

                  {/* Delivery Mode & Optional Note */}
                  <div className="pt-3 mt-4 border-t border-white/10 space-y-3">
                    <div>
                      <p className="text-xs font-medium text-[#D6CCE4] mb-2">
                        Como prefere receber?
                      </p>
                      <div className="grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-white/6 border border-white/10">
                        {(['Entrega', 'Retirada na loja'] as DeliveryMode[]).map((mode) => {
                          const active = deliveryMode === mode;
                          return (
                            <button
                              key={mode}
                              type="button"
                              onClick={() => setDeliveryMode(mode)}
                              aria-pressed={active}
                              className={`min-h-[40px] px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-150 cursor-pointer whitespace-nowrap ${
                                active
                                  ? 'bg-[#3E1666] text-[#FAF8FC] shadow-sm border border-[#D4AF37]/40'
                                  : 'text-[#C6B9D8] hover:text-[#FAF8FC]'
                              }`}
                            >
                              {mode}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <p className="text-xs font-medium text-[#D6CCE4] mb-2">
                        Forma de pagamento
                      </p>
                      <div className="grid grid-cols-3 gap-1.5 p-1 rounded-xl bg-white/6 border border-white/10">
                        {(['Pix', 'Dinheiro', 'Cartão'] as PaymentMethod[]).map((method) => {
                          const active = paymentMethod === method;
                          return (
                            <button
                              key={method}
                              type="button"
                              onClick={() => setPaymentMethod(method)}
                              aria-pressed={active}
                              className={`min-h-[40px] px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all duration-150 cursor-pointer whitespace-nowrap ${
                                active
                                  ? 'bg-[#3E1666] text-[#FAF8FC] shadow-sm border border-[#D4AF37]/40'
                                  : 'text-[#C6B9D8] hover:text-[#FAF8FC]'
                              }`}
                            >
                              {method}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="order-note"
                        className="block text-xs font-medium text-[#D6CCE4] mb-1.5"
                      >
                        Observação (opcional)
                      </label>
                      <input
                        id="order-note"
                        type="text"
                        value={note}
                        onChange={(e) => setNote(e.target.value)}
                        placeholder="Ex: Bairro para entrega ou preferência de cor"
                        className="w-full min-h-[42px] px-3.5 py-2 rounded-xl bg-white/8 border border-white/12 text-xs text-[#FAF8FC] placeholder:text-[#8E81A1] focus:outline-none focus:border-[#D4AF37]"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Drawer Footer */}
            {items.length > 0 && (
              <div className="p-5 border-t border-white/10 bg-[#0F0B14] space-y-3 shrink-0">
                <div className="flex items-baseline justify-between">
                  <span className="text-sm text-[#C6B9D8]">Subtotal estimado</span>
                  <span className="text-2xl font-bold text-[#E6C766] tabular-nums">
                    {formatBRL(subtotal)}
                  </span>
                </div>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full min-h-[50px] px-5 py-3 rounded-xl bg-[#D4AF37] hover:bg-[#E6C766] active:scale-[0.99] text-[#140D1C] text-sm font-bold inline-flex items-center justify-center gap-2 shadow-lg shadow-[#D4AF37]/15 transition-all duration-150 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Finalizar Pedido no WhatsApp</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="w-full min-h-[42px] px-4 py-2 rounded-xl bg-white/6 hover:bg-white/10 border border-white/10 text-xs font-medium text-[#DDD3EA] inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#E6C766]" aria-hidden="true" />
                      <span>Resumo copiado para a área de transferência</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-[#C6B9D8]" aria-hidden="true" />
                      <span>Copiar resumo do pedido</span>
                    </>
                  )}
                </button>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
