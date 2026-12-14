import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { Product } from '../types/catalog';
import { formatBRL } from '../utils/whatsapp';
import { ProductVisual } from './ProductVisual';

interface PromoBannerProps {
  products: Product[];
  onSelectProduct: (product: Product) => void;
}

const AUTOPLAY_MS = 5500;

export function PromoBanner({ products, onSelectProduct }: PromoBannerProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const slideCount = products.length;

  const goTo = useCallback(
    (nextIndex: number, dir: number) => {
      if (slideCount === 0) return;
      setDirection(dir);
      setActiveIndex((nextIndex + slideCount) % slideCount);
    },
    [slideCount]
  );

  const handleNext = useCallback(() => {
    goTo(activeIndex + 1, 1);
  }, [activeIndex, goTo]);

  const handlePrev = useCallback(() => {
    goTo(activeIndex - 1, -1);
  }, [activeIndex, goTo]);

  useEffect(() => {
    if (isPaused || slideCount <= 1) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const timer = window.setInterval(() => {
      setDirection(1);
      setActiveIndex((prev) => (prev + 1) % slideCount);
    }, AUTOPLAY_MS);

    return () => window.clearInterval(timer);
  }, [isPaused, slideCount]);

  if (slideCount === 0) return null;

  const currentProduct = products[activeIndex];

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
    setIsPaused(true);
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    const startX = touchStartX.current;
    const endX = e.changedTouches[0]?.clientX ?? null;
    touchStartX.current = null;
    setIsPaused(false);

    if (startX === null || endX === null) return;
    const delta = startX - endX;
    if (Math.abs(delta) < 40) return;
    if (delta > 0) {
      handleNext();
    } else {
      handlePrev();
    }
  };

  return (
    <section
      id="topo"
      aria-roledescription="carousel"
      aria-label="Destaques de produtos"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 sm:pt-6"
    >
      <div
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onFocusCapture={() => setIsPaused(true)}
        onBlurCapture={() => setIsPaused(false)}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#230E3B] via-[#150D20] to-[#0E0A14] border border-white/10"
      >
        <AnimatePresence mode="wait" initial={false} custom={direction}>
          <motion.div
            key={currentProduct.id}
            custom={direction}
            initial={{ opacity: 0, x: direction * 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction * -24 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 sm:grid-cols-12 items-stretch min-h-[300px] sm:min-h-[320px] lg:min-h-[360px]"
          >
            {/* Product Photo Panel */}
            <div className="sm:col-span-5 sm:order-2 relative bg-[#F2EEF6] h-52 sm:h-auto overflow-hidden">
              <ProductVisual
                name={currentProduct.name}
                image={currentProduct.image}
                artwork={currentProduct.artwork}
                size="modal"
                className="w-full h-full object-cover"
              />
              {currentProduct.badge && (
                <span
                  className={`absolute top-3.5 left-3.5 px-2.5 py-1 rounded-md text-xs font-semibold shadow-sm ${
                    currentProduct.badge === 'Oferta'
                      ? 'bg-[#D4AF37] text-[#140D1C]'
                      : 'bg-[#2B0F47]/92 text-[#F3DC8C]'
                  }`}
                >
                  {currentProduct.badge}
                </span>
              )}
            </div>

            {/* Product Details Panel */}
            <div className="sm:col-span-7 sm:order-1 px-5 py-6 sm:px-9 sm:py-8 lg:px-12 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-xs font-medium text-[#E6C766] tracking-wide">
                  <span>Destaque da loja</span>
                  <span aria-hidden="true" className="text-white/30">·</span>
                  <span className="text-[#D4C8E4]">{currentProduct.category}</span>
                </div>

                <h1
                  className="mt-2 font-editorial text-2xl sm:text-4xl lg:text-[2.65rem] font-semibold text-[#FAF8FC] leading-[1.08] tracking-tight"
                  style={{ textWrap: 'balance' }}
                >
                  {currentProduct.name}
                </h1>

                <p className="mt-2.5 text-xs sm:text-sm text-[#D6CCE4] leading-relaxed line-clamp-2 max-w-lg">
                  {currentProduct.shortDescription}
                </p>

                <div className="mt-4 flex items-baseline gap-2.5">
                  <span className="text-2xl sm:text-3xl font-bold text-[#E6C766] tabular-nums tracking-tight">
                    {formatBRL(currentProduct.price)}
                  </span>
                  {currentProduct.originalPrice && (
                    <span className="text-sm text-[#9F91B5] line-through tabular-nums">
                      {formatBRL(currentProduct.originalPrice)}
                    </span>
                  )}
                </div>
              </div>

              {/* Action + Slide Navigation Row */}
              <div className="mt-5 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => onSelectProduct(currentProduct)}
                  className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-[#D4AF37] hover:bg-[#E6C766] active:scale-[0.98] text-[#140D1C] text-sm font-semibold transition-all duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <span>Ver opções e comprar</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>

                <div className="flex items-center gap-2">
                  {/* Slide Dots */}
                  <div className="flex items-center gap-1.5 mr-1" role="tablist" aria-label="Selecionar slide">
                    {products.map((product, index) => {
                      const isCurrent = index === activeIndex;
                      return (
                        <button
                          key={product.id}
                          type="button"
                          role="tab"
                          aria-selected={isCurrent}
                          aria-label={`Ver destaque ${index + 1}: ${product.name}`}
                          onClick={() => goTo(index, index > activeIndex ? 1 : -1)}
                          className="h-8 px-0.5 flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] rounded"
                        >
                          <span
                            className={`block h-1.5 rounded-full transition-all duration-200 ${
                              isCurrent ? 'w-6 bg-[#D4AF37]' : 'w-2 bg-white/25 hover:bg-white/45'
                            }`}
                          />
                        </button>
                      );
                    })}
                  </div>

                  {/* Prev / Next Controls */}
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Produto anterior"
                    className="w-10 h-10 rounded-xl bg-white/8 hover:bg-white/15 border border-white/12 text-[#FAF8FC] flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
                  >
                    <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Próximo produto"
                    className="w-10 h-10 rounded-xl bg-white/8 hover:bg-white/15 border border-white/12 text-[#FAF8FC] flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
                  >
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
