import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Minus,
  Plus,
  ShoppingBag,
  X,
} from 'lucide-react';
import { Product, ProductVariant } from '../types/catalog';
import { formatBRL } from '../utils/whatsapp';
import { ProductVisual } from './ProductVisual';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, variant: ProductVariant, quantity: number) => void;
  onPrevProduct?: () => void;
  onNextProduct?: () => void;
  currentPosition?: number;
  totalCount?: number;
}

export function ProductModal({
  product,
  onClose,
  onAddToCart,
  onPrevProduct,
  onNextProduct,
  currentPosition,
  totalCount,
}: ProductModalProps) {
  const [selectedVariantId, setSelectedVariantId] = useState<string>('');
  const [quantity, setQuantity] = useState<number>(1);
  const [navDirection, setNavDirection] = useState<number>(1);
  const bodyScrollRef = useRef<HTMLDivElement | null>(null);
  const touchStartX = useRef<number | null>(null);

  const canNavigate = Boolean(
    onPrevProduct && onNextProduct && totalCount && totalCount > 1
  );

  useEffect(() => {
    if (product) {
      setSelectedVariantId(product.variants[0]?.id ?? '');
      setQuantity(1);
      bodyScrollRef.current?.scrollTo({ top: 0 });
    }
  }, [product]);

  const triggerPrev = () => {
    if (!onPrevProduct) return;
    setNavDirection(-1);
    onPrevProduct();
  };

  const triggerNext = () => {
    if (!onNextProduct) return;
    setNavDirection(1);
    onNextProduct();
  };

  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowLeft' && canNavigate && onPrevProduct) {
        event.preventDefault();
        setNavDirection(-1);
        onPrevProduct();
      } else if (event.key === 'ArrowRight' && canNavigate && onNextProduct) {
        event.preventDefault();
        setNavDirection(1);
        onNextProduct();
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [product, onClose, canNavigate, onPrevProduct, onNextProduct]);

  const activeVariant =
    product?.variants.find((v) => v.id === selectedVariantId) ?? product?.variants[0];
  const unitPrice = product ? product.price + (activeVariant?.priceDelta ?? 0) : 0;
  const lineTotal = unitPrice * quantity;

  const handleConfirmAdd = () => {
    if (!product || !activeVariant) return;
    onAddToCart(product, activeVariant, quantity);
    onClose();
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!canNavigate) return;
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (!canNavigate) return;
    const startX = touchStartX.current;
    const endX = e.changedTouches[0]?.clientX ?? null;
    touchStartX.current = null;
    if (startX === null || endX === null) return;
    const delta = startX - endX;
    if (Math.abs(delta) < 50) return;
    if (delta > 0) {
      triggerNext();
    } else {
      triggerPrev();
    }
  };

  return (
    <AnimatePresence>
      {product && activeVariant && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="product-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/75 backdrop-blur-xs"
          />

          {/* Sheet / Modal Panel */}
          <motion.div
            initial={{ opacity: 0, y: 36 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 28 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-2xl max-h-[90vh] bg-[#FAF8FC] text-[#16111D] rounded-t-3xl sm:rounded-2xl shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Mobile Drag Indicator */}
            <div className="sm:hidden pt-3 pb-1 flex justify-center shrink-0">
              <div className="w-10 h-1 rounded-full bg-[#D5CCE0]" />
            </div>

            {/* Floating Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Fechar detalhes do produto"
              className="absolute top-3.5 right-3.5 z-20 w-10 h-10 rounded-full bg-white/85 hover:bg-white text-[#16111D] border border-[#E5DDF0] shadow-xs flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2B0F47]"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>

            {/* Scrollable Body */}
            <div ref={bodyScrollRef} className="overflow-y-auto flex-1">
              <motion.div
                key={product.id}
                initial={{ opacity: 0.35, x: navDirection * 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-1 sm:grid-cols-12"
              >
                {/* Product Visual (supports horizontal touch swipe and subtle side arrows) */}
                <div
                  onTouchStart={handleTouchStart}
                  onTouchEnd={handleTouchEnd}
                  className="sm:col-span-5 bg-[#F2EEF6] aspect-[4/3] sm:aspect-auto sm:min-h-[320px] relative overflow-hidden"
                >
                  <ProductVisual
                    name={product.name}
                    image={product.image}
                    artwork={product.artwork}
                    size="modal"
                  />
                  {product.badge && (
                    <span
                      className={`absolute top-3.5 left-3.5 px-2.5 py-1 rounded-md text-xs font-semibold shadow-sm ${
                        product.badge === 'Oferta'
                          ? 'bg-[#D4AF37] text-[#140D1C]'
                          : 'bg-[#2B0F47] text-[#F3DC8C]'
                      }`}
                    >
                      {product.badge}
                    </span>
                  )}

                  {canNavigate && (
                    <>
                      <button
                        type="button"
                        onClick={triggerPrev}
                        aria-label="Produto anterior"
                        className="absolute left-2.5 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white/60 hover:bg-white/90 active:scale-95 backdrop-blur-xs text-[#2B0F47]/75 hover:text-[#2B0F47] border border-black/8 shadow-xs flex items-center justify-center transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2B0F47]"
                      >
                        <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={triggerNext}
                        aria-label="Próximo produto"
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-white/60 hover:bg-white/90 active:scale-95 backdrop-blur-xs text-[#2B0F47]/75 hover:text-[#2B0F47] border border-black/8 shadow-xs flex items-center justify-center transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2B0F47]"
                      >
                        <ChevronRight className="w-5 h-5" aria-hidden="true" />
                      </button>
                    </>
                  )}
                </div>

                {/* Details & Variants */}
                <div className="sm:col-span-7 p-5 sm:p-6 flex flex-col">
                  <div className="flex items-center gap-2 text-xs font-medium text-[#6C5E80]">
                    <span>{product.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>Cód. {product.sku}</span>
                  </div>

                  <h2
                    id="product-modal-title"
                    className="mt-1.5 font-editorial text-2xl sm:text-[1.75rem] font-semibold text-[#16111D] leading-tight pr-8"
                  >
                    {product.name}
                  </h2>

                  <div className="mt-2.5 flex items-baseline gap-2.5">
                    <span className="text-2xl font-bold text-[#2B0F47] tabular-nums">
                      {formatBRL(unitPrice)}
                    </span>
                    {product.originalPrice && (
                      <span className="text-sm text-[#8A7E9B] line-through tabular-nums">
                        {formatBRL(product.originalPrice)}
                      </span>
                    )}
                  </div>

                  <p className="mt-3 text-sm text-[#4A4158] leading-relaxed">
                    {product.shortDescription}
                  </p>

                  {/* Specifications */}
                  <ul className="mt-3.5 space-y-1 text-xs text-[#5C526B]">
                    {product.specs.map((spec) => (
                      <li key={spec} className="flex items-start gap-2">
                        <span
                          aria-hidden="true"
                          className="mt-1.5 w-1 h-1 rounded-full bg-[#C89D3C] shrink-0"
                        />
                        <span>{spec}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Variant Selector */}
                  <div className="mt-5 pt-4 border-t border-[#E6DFEF]">
                    <p className="text-xs font-semibold text-[#2B0F47] tracking-wide">
                      {product.variantLabel}:{' '}
                      <span className="font-normal text-[#5C526B]">{activeVariant.label}</span>
                    </p>

                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {product.variants.map((variant) => {
                        const isSelected = variant.id === activeVariant.id;
                        return (
                          <button
                            key={variant.id}
                            type="button"
                            onClick={() => setSelectedVariantId(variant.id)}
                            aria-pressed={isSelected}
                            className={`min-h-[42px] px-3 py-2 rounded-xl text-xs font-semibold border inline-flex items-center gap-2 transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2B0F47] ${
                              isSelected
                                ? 'bg-[#2B0F47] text-[#FAF8FC] border-[#2B0F47] shadow-sm'
                                : 'bg-white text-[#2B1F3A] border-[#DCD3E8] hover:border-[#5A2885]'
                            }`}
                          >
                            {variant.swatch && (
                              <span
                                aria-hidden="true"
                                className="w-3.5 h-3.5 rounded-full border border-black/15 shrink-0"
                                style={{ backgroundColor: variant.swatch }}
                              />
                            )}
                            <span className="whitespace-nowrap">{variant.label}</span>
                            {variant.priceDelta ? (
                              <span
                                className={`text-[11px] tabular-nums ${
                                  isSelected ? 'text-[#E6C766]' : 'text-[#6C5E80]'
                                }`}
                              >
                                +{formatBRL(variant.priceDelta)}
                              </span>
                            ) : null}
                            {isSelected && (
                              <Check className="w-3.5 h-3.5 text-[#E6C766] shrink-0" aria-hidden="true" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Sticky Purchase Bar */}
            <div className="shrink-0 p-4 sm:px-6 bg-white border-t border-[#E6DFEF] flex items-center gap-3">
              {/* Quantity Stepper */}
              <div
                className="inline-flex items-center rounded-xl border border-[#DCD3E8] bg-[#FAF8FC]"
                aria-label="Quantidade"
              >
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  disabled={quantity <= 1}
                  aria-label="Diminuir quantidade"
                  className="w-11 h-11 flex items-center justify-center text-[#2B0F47] hover:bg-[#EFEAF6] disabled:opacity-35 rounded-l-xl transition-colors cursor-pointer disabled:cursor-not-allowed"
                >
                  <Minus className="w-4 h-4" aria-hidden="true" />
                </button>
                <span className="w-9 text-center text-sm font-bold text-[#16111D] tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Aumentar quantidade"
                  className="w-11 h-11 flex items-center justify-center text-[#2B0F47] hover:bg-[#EFEAF6] rounded-r-xl transition-colors cursor-pointer"
                >
                  <Plus className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              {/* Add to Bag CTA */}
              <button
                type="button"
                onClick={handleConfirmAdd}
                className="flex-1 min-h-[46px] px-4 py-2.5 rounded-xl bg-[#D4AF37] hover:bg-[#E6C766] active:scale-[0.98] text-[#140D1C] text-sm font-bold inline-flex items-center justify-center gap-2 shadow-sm transition-all duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2B0F47]"
              >
                <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Adicionar</span>
                <span className="tabular-nums font-semibold">· {formatBRL(lineTotal)}</span>
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
