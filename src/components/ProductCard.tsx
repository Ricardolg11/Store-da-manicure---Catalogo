import { Plus, SlidersHorizontal } from 'lucide-react';
import { Product } from '../types/catalog';
import { formatBRL } from '../utils/whatsapp';
import { ProductVisual } from './ProductVisual';

interface ProductCardProps {
  product: Product;
  onSelect: (product: Product) => void;
  onQuickAdd: (product: Product) => void;
}

export function ProductCard({ product, onSelect, onQuickAdd }: ProductCardProps) {
  const hasMultipleVariants = product.variants.length > 1;

  return (
    <article className="group bg-white dark:bg-[#FAF8FC] rounded-2xl overflow-hidden flex flex-col border border-[#E5DDF0] dark:border-white/10 transition-all duration-200 hover:-translate-y-0.5 shadow-xs hover:shadow-lg hover:shadow-[#2B0F47]/10 dark:hover:shadow-black/30">
      {/* Clickable Visual + Info Area */}
      <button
        type="button"
        onClick={() => onSelect(product)}
        className="text-left flex-1 flex flex-col cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#D4AF37]"
      >
        {/* Standardized Square Image Container */}
        <div className="relative w-full aspect-square bg-[#F2EEF6] overflow-hidden">
          <ProductVisual
            name={product.name}
            image={product.image}
            artwork={product.artwork}
            size="card"
            className="transition-transform duration-300 group-hover:scale-[1.03]"
          />

          {/* Optional Single Discreet Badge */}
          {product.badge && (
            <span
              className={`absolute top-2.5 left-2.5 px-2.5 py-1 rounded-md text-[10px] sm:text-[11px] font-semibold tracking-wide leading-none shadow-sm ${
                product.badge === 'Oferta'
                  ? 'bg-[#D4AF37] text-[#140D1C]'
                  : 'bg-[#2B0F47]/92 text-[#F3DC8C]'
              }`}
            >
              {product.badge}
            </span>
          )}
        </div>

        {/* Clean Metadata & Price */}
        <div className="p-3 sm:p-4 flex-1 flex flex-col">
          <span className="text-[11px] font-medium text-[#6C5E80] truncate">
            {product.category}
          </span>

          <h3 className="mt-1 text-[13.5px] sm:text-[15px] font-semibold text-[#16111D] leading-snug line-clamp-2 min-h-[2.45rem] sm:min-h-[2.7rem]">
            {product.name}
          </h3>

          <div className="mt-auto pt-2.5 flex items-baseline gap-2 flex-wrap">
            <span className="text-base sm:text-lg font-bold text-[#2B0F47] tabular-nums tracking-tight">
              {formatBRL(product.price)}
            </span>
            {product.originalPrice && (
              <span className="text-xs text-[#8A7E9B] line-through tabular-nums">
                {formatBRL(product.originalPrice)}
              </span>
            )}
          </div>
        </div>
      </button>

      {/* Action Footer */}
      <div className="px-3 pb-3 sm:px-4 sm:pb-4">
        {hasMultipleVariants ? (
          <button
            type="button"
            onClick={() => onSelect(product)}
            className="w-full min-h-[42px] px-3 py-2 rounded-xl bg-[#2B0F47] hover:bg-[#3E1666] active:scale-[0.98] text-[#FAF8FC] text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-1.5 transition-all duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
          >
            <SlidersHorizontal className="w-3.5 h-3.5 text-[#E6C766] shrink-0" aria-hidden="true" />
            <span>Ver opções</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={() => onQuickAdd(product)}
            className="w-full min-h-[42px] px-3 py-2 rounded-xl bg-[#D4AF37] hover:bg-[#E6C766] active:scale-[0.98] text-[#140D1C] text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-1.5 transition-all duration-150 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2B0F47]"
          >
            <Plus className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>Adicionar</span>
          </button>
        )}
      </div>
    </article>
  );
}
