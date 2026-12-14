import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowDownRight, ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { HERO_BANNER_IMAGE } from '../data/products';
import { Product } from '../types/catalog';
import { formatBRL } from '../utils/whatsapp';
import { ProductVisual } from './ProductVisual';

interface PromoBannerProps {
  products: Product[];
  onSelectProduct: (product: Product) => void;
  onExploreCatalog: () => void;
}

const AUTOPLAY_MS = 4000;

const SLIDE_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const slideVariants = {
  enter: (dir: number) => ({
    opacity: 0,
    x: dir * 32,
    scale: 0.992,
  }),
  center: {
    opacity: 1,
    x: 0,
    scale: 1,
  },
  exit: (dir: number) => ({
    opacity: 0,
    x: dir * -24,
    scale: 0.992,
  }),
};

export function PromoBanner({
  products,
  onSelectProduct,
  onExploreCatalog,
}: PromoBannerProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const touchStartX = useRef<number | null>(null);

  // Slide 0 is the editorial Hero Store Banner; slides 1..N are the featured products
  const totalSlides = 1 + products.length;

  const goTo = useCallback(
    (nextIndex: number, dir: number) => {
      if (totalSlides === 0) return;
      setDirection(dir);
      setActiveIndex((nextIndex + totalSlides) % totalSlides);
    },
    [totalSlides]
  );

  const handleNext = useCallback(() => {
    goTo(activeIndex + 1, 1);
  }, [activeIndex, goTo]);

  const handlePrev = useCallback(() => {
    goTo(activeIndex - 1, -1);
  }, [activeIndex, goTo]);

  useEffect(() => {
    if (totalSlides <= 1) return;

    const timer = window.setTimeout(() => {
      setDirection(1);
      setActiveIndex((prev) => (prev + 1) % totalSlides);
    }, AUTOPLAY_MS);

    return () => window.clearTimeout(timer);
  }, [activeIndex, totalSlides]);

  const isHeroSlide = activeIndex === 0;
  const currentProduct = isHeroSlide ? null : products[activeIndex - 1];

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    const startX = touchStartX.current;
    const endX = e.changedTouches[0]?.clientX ?? null;
    touchStartX.current = null;

    if (startX === null || endX === null) return;
    const delta = startX - endX;
    if (Math.abs(delta) < 40) return;
    if (delta > 0) {
      handleNext();
    } else {
      handlePrev();
    }
  };

  const handleTouchCancel = () => {
    touchStartX.current = null;
  };

  const slideControls = (
    <div className="flex items-center gap-2">
      {/* Slide Dots */}
      <div
        className="flex items-center gap-1.5 mr-1"
        role="tablist"
        aria-label="Selecionar slide"
      >
        {Array.from({ length: totalSlides }).map((_, index) => {
          const isCurrent = index === activeIndex;
          const slideLabel =
            index === 0
              ? 'Banner principal Store da Manicure'
              : `Destaque ${index}: ${products[index - 1]?.name ?? ''}`;
          return (
            <button
              key={index === 0 ? 'hero-banner' : products[index - 1]?.id}
              type="button"
              role="tab"
              aria-selected={isCurrent}
              aria-label={slideLabel}
              onClick={() => goTo(index, index > activeIndex ? 1 : -1)}
              className="h-8 px-0.5 flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] rounded"
            >
              <span
                className={`block h-1.5 rounded-full transition-all duration-200 ${
                  isCurrent ? 'w-6 bg-[#D4AF37]' : 'w-2 bg-white/30 hover:bg-white/50'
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
        aria-label="Slide anterior"
        className="w-10 h-10 rounded-xl bg-white/10 hover:bg-white/18 border border-white/15 text-[#FAF8FC] flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
      >
        <ChevronLeft className="w-4 h-4" aria-hidden="true" />
      </button>
      <button
        type="button"
        onClick={handleNext}
        aria-label="Próximo slide"
        className="w-10 h-10 rounded-xl bg-white/10 hover:bg-white/18 border border-white/15 text-[#FAF8FC] flex items-center justify-center transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
      >
        <ChevronRight className="w-4 h-4" aria-hidden="true" />
      </button>
    </div>
  );

  return (
    <section
      id="topo"
      aria-roledescription="carousel"
      aria-label="Destaques da loja e produtos"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 sm:pt-6"
    >
      <div
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onTouchCancel={handleTouchCancel}
        className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#230E3B] via-[#150D20] to-[#0E0A14] border border-white/10"
      >
        <AnimatePresence mode="popLayout" initial={false} custom={direction}>
          {isHeroSlide ? (
            <motion.div
              key="hero-store-banner"
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.65, ease: SLIDE_EASE }}
              className="relative w-full min-h-[420px] sm:min-h-[340px] lg:min-h-[370px] flex flex-col sm:flex-row sm:items-stretch will-change-transform"
            >
              {/* Mobile Top Image (fully visible, no heavy scrim hiding the products) */}
              {!heroImgFailed && (
                <div className="sm:hidden relative h-48 w-full overflow-hidden bg-[#120A1B]">
                  <motion.img
                    initial={{ scale: 1.05 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.9, ease: SLIDE_EASE }}
                    src={HERO_BANNER_IMAGE}
                    alt="Produtos profissionais de nail design da Store da Manicure em mármore escuro com detalhes dourados"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgFailed(true)}
                    className="w-full h-full object-cover object-right"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#150D20] to-transparent"
                  />
                </div>
              )}

              {/* Desktop Full-Bleed Editorial Background Image */}
              {!heroImgFailed && (
                <>
                  <motion.img
                    initial={{ scale: 1.04 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.95, ease: SLIDE_EASE }}
                    src={HERO_BANNER_IMAGE}
                    alt="Produtos profissionais de nail design da Store da Manicure em mármore escuro com detalhes dourados"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgFailed(true)}
                    className="hidden sm:block absolute inset-0 w-full h-full object-cover object-right"
                  />
                  <div
                    aria-hidden="true"
                    className="hidden sm:block absolute inset-0 bg-gradient-to-r from-[#0E0914]/95 via-[#1B0B2E]/78 to-transparent"
                  />
                </>
              )}

              {/* Hero Copy & Controls */}
              <div className="relative z-10 w-full px-5 py-6 sm:px-9 sm:py-8 lg:px-12 flex flex-col justify-between">
                <div className="max-w-lg">
                  <p className="text-xs sm:text-[13px] font-medium text-[#E6C766] tracking-wide">
                    Catálogo Oficial · @storedamanicure
                  </p>

                  <h1
                    className="mt-2 font-editorial text-2xl sm:text-4xl lg:text-[2.75rem] font-semibold text-[#FAF8FC] leading-[1.08] tracking-tight"
                    style={{ textWrap: 'balance' }}
                  >
                    Insumos de alta performance para sua bancada profissional
                  </h1>

                  <p className="mt-2.5 text-xs sm:text-sm text-[#DDD3EA] leading-relaxed max-w-md">
                    Monte sua sacola em segundos e finalize direto no WhatsApp com envio rápido ou retirada na loja.
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={onExploreCatalog}
                    className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-xl bg-[#D4AF37] hover:bg-[#E6C766] active:scale-[0.98] text-[#140D1C] text-sm font-semibold transition-all duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <span>Explorar catálogo</span>
                    <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
                  </button>

                  {slideControls}
                </div>
              </div>
            </motion.div>
          ) : (
            currentProduct && (
              <motion.div
                key={currentProduct.id}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.65, ease: SLIDE_EASE }}
                className="w-full grid grid-cols-1 sm:grid-cols-12 items-stretch min-h-[420px] sm:min-h-[340px] lg:min-h-[370px] will-change-transform"
              >
                {/* Product Photo Panel */}
                <div className="sm:col-span-5 sm:order-2 relative bg-[#F2EEF6] h-48 sm:h-auto overflow-hidden">
                  <motion.div
                    initial={{ scale: 1.05 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.9, ease: SLIDE_EASE }}
                    className="w-full h-full"
                  >
                    <ProductVisual
                      name={currentProduct.name}
                      image={currentProduct.image}
                      artwork={currentProduct.artwork}
                      size="modal"
                      className="w-full h-full object-cover"
                    />
                  </motion.div>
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

                    {slideControls}
                  </div>
                </div>
              </motion.div>
            )
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
