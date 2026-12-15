import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Search, ShoppingBag, X } from 'lucide-react';
import { CartDrawer } from './components/CartDrawer';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { ProductCard } from './components/ProductCard';
import { ProductModal } from './components/ProductModal';
import { PromoBanner } from './components/PromoBanner';
import { CATEGORIES, PRODUCTS } from './data/products';
import { CartItem, CategoryId, Product, ProductVariant } from './types/catalog';
import { formatBRL } from './utils/whatsapp';

const CART_STORAGE_KEY = 'store-da-manicure-cart-v1';
const THEME_STORAGE_KEY = 'store-da-manicure-theme-v1';

type QuickFilterMode = 'all' | 'bestsellers' | 'offers';
type ThemeMode = 'light' | 'dark';

interface ToastState {
  id: number;
  message: string;
}

function loadSavedTheme(): ThemeMode {
  try {
    const raw = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (raw === 'light' || raw === 'dark') return raw;
  } catch {
    // Ignore storage access errors
  }
  return 'dark';
}

function loadSavedCart(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed;
  } catch {
    return [];
  }
}

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(loadSavedTheme);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<CategoryId>('Todos');
  const [quickFilter, setQuickFilter] = useState<QuickFilterMode>('all');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>(loadSavedCart);
  const [toast, setToast] = useState<ToastState | null>(null);

  const catalogRef = useRef<HTMLElement | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const isDark = theme === 'dark';
    document.documentElement.classList.toggle('dark', isDark);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', isDark ? '#0F0B14' : '#FAF8FC');
    }
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage access errors
    }
  }, [theme]);

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage quota errors in restricted browsing modes
    }
  }, [cartItems]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const showToast = useCallback((message: string) => {
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToast({ id: Date.now(), message });
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
    }, 3200);
  }, []);

  const handleAddToCart = useCallback(
    (product: Product, variant: ProductVariant, quantity: number) => {
      const unitPrice = product.price + (variant.priceDelta ?? 0);
      const key = `${product.id}__${variant.id}`;

      setCartItems((prev) => {
        const existing = prev.find((item) => item.key === key);
        if (existing) {
          return prev.map((item) =>
            item.key === key
              ? { ...item, quantity: item.quantity + quantity }
              : item
          );
        }
        return [
          ...prev,
          {
            key,
            productId: product.id,
            name: product.name,
            category: product.category,
            variantId: variant.id,
            variantLabel: variant.label,
            unitPrice,
            quantity,
            image: product.image,
            artwork: product.artwork,
          },
        ];
      });

      showToast(`${product.name} (${variant.label}) adicionado à sacola`);
    },
    [showToast]
  );

  const handleQuickAdd = useCallback(
    (product: Product) => {
      const defaultVariant = product.variants[0];
      if (!defaultVariant) return;
      handleAddToCart(product, defaultVariant, 1);
    },
    [handleAddToCart]
  );

  const handleUpdateQuantity = useCallback((key: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.key === key
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const handleRemoveItem = useCallback((key: string) => {
    setCartItems((prev) => prev.filter((item) => item.key !== key));
  }, []);

  const handleClearCart = useCallback(() => {
    setCartItems([]);
  }, []);

  const scrollToCatalog = useCallback(() => {
    catalogRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, []);

  const handleSelectQuickFilter = useCallback(
    (mode: QuickFilterMode) => {
      setQuickFilter(mode);
      setActiveCategory('Todos');
      setSearchQuery('');
      if (mode !== 'all') {
        scrollToCatalog();
      }
    },
    [scrollToCatalog]
  );

  const handleSelectCategory = useCallback((category: CategoryId) => {
    setActiveCategory(category);
    setQuickFilter('all');
  }, []);

  const filteredProducts = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    return PRODUCTS.filter((product) => {
      if (activeCategory !== 'Todos' && product.category !== activeCategory) {
        return false;
      }

      if (quickFilter === 'bestsellers' && product.badge !== 'Mais vendido') {
        return false;
      }

      if (quickFilter === 'offers' && product.badge !== 'Oferta') {
        return false;
      }

      if (!normalizedQuery) return true;

      const haystack = [
        product.name,
        product.category,
        product.shortDescription,
        ...product.variants.map((v) => v.label),
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(normalizedQuery);
    });
  }, [activeCategory, quickFilter, searchQuery]);

  const cartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const cartSubtotal = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0),
    [cartItems]
  );

  const activeHeading = useMemo(() => {
    if (quickFilter === 'offers') return 'Ofertas da Semana';
    if (quickFilter === 'bestsellers') return 'Mais Vendidos';
    if (activeCategory !== 'Todos') return activeCategory;
    return 'Catálogo Completo';
  }, [activeCategory, quickFilter]);

  const hasActiveFilters =
    activeCategory !== 'Todos' || quickFilter !== 'all' || searchQuery.trim().length > 0;

  const navigableProducts = useMemo(() => {
    if (
      selectedProduct &&
      filteredProducts.some((item) => item.id === selectedProduct.id)
    ) {
      return filteredProducts;
    }
    return PRODUCTS;
  }, [filteredProducts, selectedProduct]);

  const selectedProductIndex = useMemo(() => {
    if (!selectedProduct) return -1;
    return navigableProducts.findIndex((item) => item.id === selectedProduct.id);
  }, [navigableProducts, selectedProduct]);

  const handleSelectPrevProduct = useCallback(() => {
    if (selectedProductIndex < 0 || navigableProducts.length <= 1) return;
    const prevIndex =
      (selectedProductIndex - 1 + navigableProducts.length) % navigableProducts.length;
    setSelectedProduct(navigableProducts[prevIndex]);
  }, [navigableProducts, selectedProductIndex]);

  const handleSelectNextProduct = useCallback(() => {
    if (selectedProductIndex < 0 || navigableProducts.length <= 1) return;
    const nextIndex = (selectedProductIndex + 1) % navigableProducts.length;
    setSelectedProduct(navigableProducts[nextIndex]);
  }, [navigableProducts, selectedProductIndex]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F4FA] dark:bg-[#0F0B14] text-[#16111D] dark:text-[#FAF8FC] transition-colors duration-200">
      <Header
        cartCount={cartCount}
        theme={theme}
        onToggleTheme={handleToggleTheme}
        onOpenCart={() => setIsCartOpen(true)}
        onSelectQuickFilter={handleSelectQuickFilter}
      />

      <main className="flex-1">
        <PromoBanner
          products={PRODUCTS.filter((p) => Boolean(p.image))}
          onSelectProduct={setSelectedProduct}
          onExploreCatalog={scrollToCatalog}
        />

        {/* Catalog Controls & Grid */}
        <section
          id="catalogo"
          ref={catalogRef}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8 scroll-mt-20"
        >
          {/* Real-Time Search Bar */}
          <div className="relative">
            <Search
              className="w-4 h-4 text-[#756789] dark:text-[#B5A5CA] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar gel construtor, cabine, motor, primer, pincel..."
              aria-label="Buscar produtos no catálogo"
              className="w-full min-h-[48px] pl-11 pr-11 py-3 rounded-xl bg-white dark:bg-[#181222] border border-[#DFD6E8] dark:border-white/12 text-sm text-[#16111D] dark:text-[#FAF8FC] placeholder:text-[#8E7FA3] dark:placeholder:text-[#9687AC] shadow-xs dark:shadow-none focus:outline-none focus:border-[#D4AF37] focus:ring-2 focus:ring-[#D4AF37]/25 transition-all"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Limpar busca"
                className="absolute right-2 top-1/2 -translate-y-1/2 w-9 h-9 rounded-lg text-[#66597A] hover:text-[#2B0F47] hover:bg-[#F2EEF6] dark:text-[#C6B9D8] dark:hover:text-[#FAF8FC] dark:hover:bg-white/8 flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>

          {/* Horizontal Category Filter Bar */}
          <div
            role="tablist"
            aria-label="Categorias de produtos"
            className="mt-4 -mx-4 px-4 sm:mx-0 sm:px-0 flex items-center gap-2 overflow-x-auto no-scrollbar pb-1"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category && quickFilter === 'all';
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleSelectCategory(category)}
                  className={`min-h-[42px] px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-all duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] ${
                    isActive
                      ? 'bg-[#2B0F47] text-[#FAF8FC] dark:bg-[#D4AF37] dark:text-[#140D1C] shadow-sm'
                      : 'bg-white text-[#4A3D5E] border border-[#DFD6E8] hover:border-[#2B0F47]/40 hover:text-[#2B0F47] dark:bg-[#191323] dark:text-[#D6CCE4] dark:border-white/10 dark:hover:border-[#D4AF37]/45 dark:hover:text-[#FAF8FC]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Section Heading & Count */}
          <div className="mt-6 mb-4 flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2 className="font-editorial text-2xl sm:text-3xl font-semibold text-[#2B0F47] dark:text-[#FAF8FC] leading-tight">
                {activeHeading}
              </h2>
              <p className="text-xs sm:text-sm text-[#66597A] dark:text-[#B8ABC9] mt-0.5 tabular-nums">
                {filteredProducts.length}{' '}
                {filteredProducts.length === 1 ? 'produto disponível' : 'produtos disponíveis'}
                {cartCount > 0 ? ` · ${cartCount} na sacola (${formatBRL(cartSubtotal)})` : ''}
              </p>
            </div>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={() => {
                  setActiveCategory('Todos');
                  setQuickFilter('all');
                  setSearchQuery('');
                }}
                className="min-h-[40px] px-3 py-1.5 text-xs font-semibold text-[#2B0F47] hover:text-[#5A2885] dark:text-[#E6C766] dark:hover:text-[#FAF8FC] transition-colors cursor-pointer whitespace-nowrap"
              >
                Ver todos os produtos
              </button>
            )}
          </div>

          {/* Product Grid (2 cols mobile, 3 tablet, 4 desktop) */}
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-5">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onSelect={setSelectedProduct}
                  onQuickAdd={handleQuickAdd}
                />
              ))}
            </div>
          ) : (
            <div className="my-8 py-14 px-6 rounded-2xl bg-white dark:bg-[#16111F] border border-[#E5DDF0] dark:border-white/10 text-center">
              <p className="font-editorial text-2xl font-semibold text-[#2B0F47] dark:text-[#FAF8FC]">
                Nenhum produto encontrado
              </p>
              <p className="mt-2 text-sm text-[#66597A] dark:text-[#B8ABC9] max-w-md mx-auto">
                Não encontramos resultados para &ldquo;{searchQuery}&rdquo; nesta seleção. Tente outro termo ou volte para todos os produtos.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setActiveCategory('Todos');
                  setQuickFilter('all');
                }}
                className="mt-5 min-h-[44px] px-5 py-2.5 rounded-xl bg-[#D4AF37] hover:bg-[#E6C766] text-[#140D1C] text-sm font-semibold transition-colors cursor-pointer"
              >
                Limpar filtros
              </button>
            </div>
          )}
        </section>
      </main>

      <Footer />

      {/* Product Details & Variants Modal */}
      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
        onPrevProduct={handleSelectPrevProduct}
        onNextProduct={handleSelectNextProduct}
        currentPosition={selectedProductIndex >= 0 ? selectedProductIndex + 1 : undefined}
        totalCount={navigableProducts.length}
      />

      {/* Slide-Over Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        items={cartItems}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      {/* Transient Add-to-Bag Feedback Toast */}
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            role="status"
            aria-live="polite"
            className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:w-auto sm:max-w-md z-40"
          >
            <div className="px-4 py-3 rounded-2xl bg-[#2B0F47] border border-[#D4AF37]/50 shadow-2xl flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="w-6 h-6 rounded-full bg-[#D4AF37] text-[#140D1C] flex items-center justify-center shrink-0">
                  <Check className="w-3.5 h-3.5" aria-hidden="true" />
                </span>
                <p className="text-xs sm:text-sm font-medium text-[#FAF8FC] truncate">
                  {toast.message}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setToast(null);
                  setIsCartOpen(true);
                }}
                className="min-h-[36px] px-3 rounded-lg bg-[#D4AF37] hover:bg-[#E6C766] text-[#140D1C] text-xs font-bold inline-flex items-center gap-1.5 shrink-0 cursor-pointer whitespace-nowrap transition-colors"
              >
                <ShoppingBag className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Ver sacola</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
