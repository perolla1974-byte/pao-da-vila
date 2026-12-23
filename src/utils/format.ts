import { STORE_CONFIG, type Product } from '../data/bakeryData';

export interface CartItem {
  product: Product;
  quantity: number;
}

export type FulfillmentType = 'retirada' | 'entrega';

export interface OrderCustomerInfo {
  name: string;
  phone: string;
  address: string;
  fulfillment: FulfillmentType;
  notes: string;
}

export function formatBRL(value: number): string {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
}

export function getStoreOpenStatus(now: Date = new Date()): {
  isOpen: boolean;
  headline: string;
  detail: string;
} {
  const day = now.getDay(); // 0 = Domingo
  const hour = now.getHours();
  const { weekdayOpen, weekdayClose, sundayOpen, sundayClose } = STORE_CONFIG.hours;

  if (day === 0) {
    const isOpen = hour >= sundayOpen && hour < sundayClose;
    return {
      isOpen,
      headline: isOpen ? 'Aberto' : 'Fechado',
      detail: isOpen ? `Até às ${sundayClose}h` : `Abre às ${weekdayOpen}h`,
    };
  }

  const isOpen = hour >= weekdayOpen && hour < weekdayClose;
  return {
    isOpen,
    headline: isOpen ? 'Aberto' : 'Fechado',
    detail: isOpen ? `Até às ${weekdayClose}h` : `Abre às ${hour < weekdayOpen ? weekdayOpen : day === 6 ? sundayOpen : weekdayOpen}h`,
  };
}

export function isWhatsappConfigured(): boolean {
  const digits = STORE_CONFIG.whatsappNumber.replace(/\D/g, '');
  return digits.length >= 10;
}

export function buildWhatsAppMessage(
  items: CartItem[],
  customer: OrderCustomerInfo,
): string {
  if (items.length === 0) {
    return `Olá! Gostaria de fazer um pedido na ${STORE_CONFIG.name}. Pode me ajudar?`;
  }

  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const delivery = customer.fulfillment === 'entrega' ? STORE_CONFIG.deliveryFee : 0;
  const total = subtotal + delivery;

  const lines: string[] = [
    `*Novo Pedido — ${STORE_CONFIG.name}*`,
    '',
    '*Itens do Pedido:*',
    ...items.map(
      (item) =>
        `• ${item.quantity}x ${item.product.name} (${formatBRL(item.product.price)} un.) = *${formatBRL(item.product.price * item.quantity)}*`,
    ),
    '',
    `Subtotal: ${formatBRL(subtotal)}`,
  ];

  if (customer.fulfillment === 'entrega') {
    lines.push(`Taxa de entrega: ${formatBRL(delivery)}`);
  }

  lines.push(`*Total: ${formatBRL(total)}*`);
  lines.push('');
  lines.push('*Dados do Cliente:*');
  lines.push(`Nome: ${customer.name.trim()}`);
  lines.push(`Telefone: ${customer.phone.trim()}`);
  lines.push(
    `Modalidade: ${customer.fulfillment === 'entrega' ? 'Entrega' : 'Retirada na padaria'}`,
  );

  if (customer.fulfillment === 'entrega' && customer.address.trim()) {
    lines.push(`Endereço: ${customer.address.trim()}`);
  }

  if (customer.notes.trim()) {
    lines.push(`Observações: ${customer.notes.trim()}`);
  }

  return lines.join('\n');
}

export function buildWhatsAppUrl(message: string): string | null {
  if (!isWhatsappConfigured()) return null;
  const digits = STORE_CONFIG.whatsappNumber.replace(/\D/g, '');
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
