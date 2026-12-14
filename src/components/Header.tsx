import { ShoppingBag } from 'lucide-react';

interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
  onSelectQuickFilter: (mode: 'all' | 'bestsellers' | 'offers') => void;
}

export function Header({ cartCount, onOpenCart, onSelectQuickFilter }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 h-16 bg-[#0F0B14]/92 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 sm:gap-8">
        {/* Brand Zone */}
        <a
          href="#topo"
          onClick={() => onSelectQuickFilter('all')}
          className="flex flex-col justify-center min-w-0 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] rounded-md"
        >
          <span className="font-editorial text-xl sm:text-2xl font-semibold tracking-tight text-[#FAF8FC] leading-none whitespace-nowrap">
            Store da Manicure
          </span>
          <span className="text-[11px] text-[#C9BDD8] tracking-wide leading-tight mt-0.5 truncate max-w-[205px] sm:max-w-none">
            Produtos profissionais para Nail Designers
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#D6CCE4]"
        >
          <a
            href="#catalogo"
            onClick={() => onSelectQuickFilter('all')}
            className="hover:text-[#E6C766] transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Catálogo
          </a>
          <a
            href="#catalogo"
            onClick={() => onSelectQuickFilter('bestsellers')}
            className="hover:text-[#E6C766] transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Mais Vendidos
          </a>
          <a
            href="#catalogo"
            onClick={() => onSelectQuickFilter('offers')}
            className="hover:text-[#E6C766] transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Ofertas
          </a>
          <a
            href="#atendimento"
            className="hover:text-[#E6C766] transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Atendimento
          </a>
        </nav>

        {/* Primary Action: Shopping Bag */}
        <button
          type="button"
          onClick={onOpenCart}
          aria-label={`Abrir sacola de compras com ${cartCount} ${cartCount === 1 ? 'item' : 'itens'}`}
          className="relative inline-flex items-center justify-center gap-2 min-h-[44px] px-3.5 sm:px-4 rounded-xl bg-[#2B0F47] hover:bg-[#3E1666] active:scale-[0.98] border border-[#D4AF37]/45 text-[#FAF8FC] text-sm font-semibold transition-all duration-150 shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
        >
          <ShoppingBag className="w-4 h-4 text-[#E6C766]" aria-hidden="true" />
          <span className="hidden sm:inline whitespace-nowrap">Sacola</span>
          <span
            className={`min-w-[22px] h-[22px] px-1.5 rounded-full text-xs font-bold tabular-nums inline-flex items-center justify-center transition-colors duration-150 ${
              cartCount > 0
                ? 'bg-[#D4AF37] text-[#140D1C]'
                : 'bg-white/12 text-[#D6CCE4]'
            }`}
          >
            {cartCount}
          </span>
        </button>
      </div>
    </header>
  );
}
