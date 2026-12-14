import { WHATSAPP_NUMBER } from '../data/products';
import { CartItem, DeliveryMode, PaymentMethod } from '../types/catalog';

export function formatBRL(value: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);
}

export function buildWhatsAppOrderMessage(
  items: CartItem[],
  subtotal: number,
  deliveryMode: DeliveryMode,
  paymentMethod: PaymentMethod,
  customerNote?: string
): string {
  const lines: string[] = [
    'Olá, *Store da Manicure*! Tudo bem?',
    'Gostaria de finalizar meu pedido pelo catálogo digital:',
    '',
  ];

  items.forEach((item, index) => {
    const itemTotal = item.unitPrice * item.quantity;
    lines.push(
      `${index + 1}. *${item.name}*`,
      `   • Opção: ${item.variantLabel}`,
      `   • Qtd: ${item.quantity}x (${formatBRL(item.unitPrice)} un.) = ${formatBRL(itemTotal)}`
    );
  });

  lines.push(
    '',
    `*Recebimento:* ${deliveryMode}`,
    `*Forma de pagamento:* ${paymentMethod}`,
    `*Total do pedido:* ${formatBRL(subtotal)}`
  );

  if (customerNote && customerNote.trim()) {
    lines.push(`*Observação:* ${customerNote.trim()}`);
  }

  lines.push('', 'Aguardo a confirmação de disponibilidade e pagamento!');

  return lines.join('\n');
}

export function buildWhatsAppOrderUrl(
  items: CartItem[],
  subtotal: number,
  deliveryMode: DeliveryMode,
  paymentMethod: PaymentMethod,
  customerNote?: string
): string {
  const text = buildWhatsAppOrderMessage(
    items,
    subtotal,
    deliveryMode,
    paymentMethod,
    customerNote
  );
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

export function buildQuickWhatsAppUrl(message?: string): string {
  const text =
    message ??
    'Olá, Store da Manicure! Vim pelo catálogo digital e gostaria de tirar uma dúvida sobre os produtos.';
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}
