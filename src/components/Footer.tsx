import { Instagram, MessageCircle } from 'lucide-react';
import { INSTAGRAM_HANDLE, INSTAGRAM_URL } from '../data/products';
import { buildQuickWhatsAppUrl } from '../utils/whatsapp';

export function Footer() {
  const quickWhatsAppUrl = buildQuickWhatsAppUrl();

  return (
    <footer
      id="atendimento"
      className="mt-16 border-t border-[#E4DCEB] dark:border-white/10 bg-[#EFEBF5] dark:bg-[#0B0810] text-[#4A4158] dark:text-[#D6CCE4] transition-colors duration-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* Store Identity */}
          <div className="md:col-span-5 space-y-2.5">
            <p className="font-editorial text-2xl font-semibold text-[#2B0F47] dark:text-[#FAF8FC]">
              Store da Manicure
            </p>
            <p className="text-sm text-[#574D66] dark:text-[#B7AAC9] leading-relaxed max-w-sm">
              Insumos selecionados para Nail Designers, extensionistas e profissionais de beleza que não abrem mão de acabamento impecável.
            </p>
            <p className="text-xs text-[#706482] dark:text-[#9C8EB0] pt-1">
              Segunda a Sábado · 09h às 18h · Envio rápido e retirada na loja
            </p>
          </div>

          {/* Quick Channels */}
          <div className="md:col-span-7 flex flex-col sm:flex-row sm:items-center md:justify-end gap-3">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-2.5 rounded-xl bg-white hover:bg-[#F7F4FA] dark:bg-[#1D1528] dark:hover:bg-[#2B0F47] border border-[#DDD4EA] dark:border-white/12 text-sm font-medium text-[#2B0F47] dark:text-[#FAF8FC] transition-colors whitespace-nowrap"
            >
              <Instagram className="w-4 h-4 text-[#A98622] dark:text-[#E6C766]" aria-hidden="true" />
              <span>{INSTAGRAM_HANDLE}</span>
            </a>

            <a
              href={quickWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 min-h-[46px] px-5 py-2.5 rounded-xl bg-[#D4AF37] hover:bg-[#E6C766] text-[#140D1C] text-sm font-semibold transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Atendimento no WhatsApp</span>
            </a>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-[#DFD6E8] dark:border-white/8 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#726585] dark:text-[#8D7FA3]">
          <p>© {new Date().getFullYear()} Store da Manicure. Todos os direitos reservados.</p>
          <p>Pedidos confirmados diretamente via WhatsApp oficial.</p>
        </div>
      </div>
    </footer>
  );
}
