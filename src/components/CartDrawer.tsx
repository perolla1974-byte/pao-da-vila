import { useState, type FormEvent } from 'react';
import { X, Minus, Plus, Trash2, ShoppingBag, Copy, Check, AlertCircle } from 'lucide-react';
import { STORE_CONFIG } from '../data/bakeryData';
import {
  formatBRL,
  buildWhatsAppMessage,
  buildWhatsAppUrl,
  isWhatsappConfigured,
  type CartItem,
  type OrderCustomerInfo,
  type FulfillmentType,
} from '../utils/format';
import { WhatsAppIcon } from './BrandMarks';

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
}

export function CartDrawer({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [customer, setCustomer] = useState<OrderCustomerInfo>({
    name: '',
    phone: '',
    address: '',
    fulfillment: 'retirada',
    notes: '',
  });
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [configNotice, setConfigNotice] = useState(false);

  if (!open) return null;

  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const deliveryFee = customer.fulfillment === 'entrega' ? STORE_CONFIG.deliveryFee : 0;
  const total = subtotal + deliveryFee;
  const whatsappReady = isWhatsappConfigured();

  const validate = (): boolean => {
    if (items.length === 0) {
      setError('Adicione pelo menos um item ao carrinho antes de enviar o pedido.');
      return false;
    }
    if (!customer.name.trim()) {
      setError('Informe seu nome para identificar o pedido.');
      return false;
    }
    if (customer.phone.replace(/\D/g, '').length < 8) {
      setError('Informe um telefone válido com DDD.');
      return false;
    }
    if (customer.fulfillment === 'entrega' && !customer.address.trim()) {
      setError('Informe o endereço completo para entrega.');
      return false;
    }
    setError(null);
    return true;
  };

  const handleSubmitWhatsApp = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const message = buildWhatsAppMessage(items, customer);
    const url = buildWhatsAppUrl(message);
    if (!url) {
      setConfigNotice(true);
      return;
    }
    setConfigNotice(false);
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.click();
  };

  const handleCopySummary = async () => {
    const message = buildWhatsAppMessage(items, customer);
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setError('Não foi possível copiar automaticamente. Selecione o texto do pedido manualmente.');
    }
  };

  const setFulfillment = (mode: FulfillmentType) => {
    setCustomer((prev) => ({ ...prev, fulfillment: mode }));
    setError(null);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Carrinho e finalização de pedido"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-md flex-col bg-[#241006] text-[#fff6e3] shadow-2xl ring-1 ring-[#f2b84b]/35"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Cabeçalho do carrinho */}
        <div className="flex items-center justify-between border-b border-[#f2b84b]/25 bg-[#311608] px-4 py-3.5">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#ffca28]" />
            <h2 className="font-display italic text-2xl font-bold text-[#ffca28]">
              Seu Pedido
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar carrinho"
            className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#47210d] text-[#fff6e3] transition hover:bg-[#5c2c12] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffca28]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Conteúdo rolável */}
        <div className="flex-1 overflow-y-auto px-4 py-4 space-y-5">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#3a1b0b] text-[#ffca28]/80">
                <ShoppingBag className="h-8 w-8" />
              </div>
              <p className="mt-4 text-base font-bold text-[#fff6e3]">
                Seu carrinho está vazio
              </p>
              <p className="mt-1 max-w-xs text-sm text-[#e7cca0]">
                Escolha pães quentinhos, salgados, bolos ou ofertas da semana para montar seu pedido.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="btn-gold mt-5 rounded-full px-6 py-2.5 text-sm font-extrabold text-[#2c1408] transition"
              >
                Ver cardápio
              </button>
            </div>
          ) : (
            <>
              {/* Lista de itens */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#f3ca7c]">
                    Itens selecionados ({items.reduce((s, i) => s + i.quantity, 0)})
                  </span>
                  <button
                    type="button"
                    onClick={onClearCart}
                    className="text-xs font-semibold text-[#f19b9b] underline-offset-2 hover:underline"
                  >
                    Limpar carrinho
                  </button>
                </div>

                {items.map(({ product, quantity }) => (
                  <div
                    key={product.id}
                    className="flex items-center gap-3 rounded-xl bg-[#341709] p-2.5 ring-1 ring-[#f2b84b]/20"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      referrerPolicy="no-referrer"
                      className="h-14 w-16 shrink-0 rounded-lg object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <h3 className="truncate text-sm font-bold text-white">
                        {product.name}
                      </h3>
                      <p className="text-xs text-[#e7cca0] tabular-nums">
                        {formatBRL(product.price)} · {product.unit}
                      </p>
                      <div className="mt-1.5 flex items-center justify-between">
                        <div className="flex items-center gap-1.5 rounded-lg bg-[#210f06] p-0.5 ring-1 ring-[#f2b84b]/25">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(product.id, -1)}
                            aria-label={`Diminuir quantidade de ${product.name}`}
                            className="flex h-7 w-7 items-center justify-center rounded-md text-[#ffca28] hover:bg-[#3d1b0a]"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="w-6 text-center text-xs font-extrabold tabular-nums">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(product.id, 1)}
                            aria-label={`Aumentar quantidade de ${product.name}`}
                            className="flex h-7 w-7 items-center justify-center rounded-md text-[#ffca28] hover:bg-[#3d1b0a]"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <div className="flex items-center gap-2">
                          <span className="text-sm font-extrabold text-[#ffca28] tabular-nums">
                            {formatBRL(product.price * quantity)}
                          </span>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(product.id)}
                            aria-label={`Remover ${product.name}`}
                            className="flex h-7 w-7 items-center justify-center rounded-md text-[#e7b5b5] transition hover:bg-[#5c1d1d] hover:text-white"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Formulário de entrega / retirada */}
              <form id="checkout-form" onSubmit={handleSubmitWhatsApp} className="space-y-3 border-t border-[#f2b84b]/20 pt-4">
                <h3 className="text-sm font-bold text-[#ffca28]">
                  Dados para concluir o pedido
                </h3>

                {/* Modalidade */}
                <div className="grid grid-cols-2 gap-2 rounded-xl bg-[#1a0b04] p-1 ring-1 ring-[#f2b84b]/25">
                  <button
                    type="button"
                    onClick={() => setFulfillment('retirada')}
                    className={`rounded-lg py-2.5 text-xs font-bold transition ${
                      customer.fulfillment === 'retirada'
                        ? 'bg-[#ffca28] text-[#2c1408] shadow'
                        : 'text-[#e7cca0] hover:text-white'
                    }`}
                  >
                    Retirada na padaria
                  </button>
                  <button
                    type="button"
                    onClick={() => setFulfillment('entrega')}
                    className={`rounded-lg py-2.5 text-xs font-bold transition ${
                      customer.fulfillment === 'entrega'
                        ? 'bg-[#ffca28] text-[#2c1408] shadow'
                        : 'text-[#e7cca0] hover:text-white'
                    }`}
                  >
                    Entrega ({formatBRL(STORE_CONFIG.deliveryFee)})
                  </button>
                </div>

                <div>
                  <label htmlFor="order-name" className="mb-1 block text-xs font-semibold text-[#f3dca8]">
                    Nome completo *
                  </label>
                  <input
                    id="order-name"
                    type="text"
                    required
                    value={customer.name}
                    onChange={(e) => setCustomer((prev) => ({ ...prev, name: e.target.value }))}
                    placeholder="Ex.: Maria Oliveira"
                    className="w-full rounded-xl border border-[#8e5725]/60 bg-[#1a0b04] px-3.5 py-2.5 text-sm text-white placeholder-[#9f7d54] focus:border-[#ffca28] focus:outline-none focus:ring-1 focus:ring-[#ffca28]"
                  />
                </div>

                <div>
                  <label htmlFor="order-phone" className="mb-1 block text-xs font-semibold text-[#f3dca8]">
                    Telefone / WhatsApp *
                  </label>
                  <input
                    id="order-phone"
                    type="tel"
                    required
                    value={customer.phone}
                    onChange={(e) => setCustomer((prev) => ({ ...prev, phone: e.target.value }))}
                    placeholder="Ex.: (11) 99999-9999"
                    className="w-full rounded-xl border border-[#8e5725]/60 bg-[#1a0b04] px-3.5 py-2.5 text-sm text-white placeholder-[#9f7d54] focus:border-[#ffca28] focus:outline-none focus:ring-1 focus:ring-[#ffca28]"
                  />
                </div>

                {customer.fulfillment === 'entrega' && (
                  <div>
                    <label htmlFor="order-address" className="mb-1 block text-xs font-semibold text-[#f3dca8]">
                      Endereço de entrega *
                    </label>
                    <input
                      id="order-address"
                      type="text"
                      required
                      value={customer.address}
                      onChange={(e) => setCustomer((prev) => ({ ...prev, address: e.target.value }))}
                      placeholder="Rua, número, bairro e complemento"
                      className="w-full rounded-xl border border-[#8e5725]/60 bg-[#1a0b04] px-3.5 py-2.5 text-sm text-white placeholder-[#9f7d54] focus:border-[#ffca28] focus:outline-none focus:ring-1 focus:ring-[#ffca28]"
                    />
                  </div>
                )}

                <div>
                  <label htmlFor="order-notes" className="mb-1 block text-xs font-semibold text-[#f3dca8]">
                    Observações (opcional)
                  </label>
                  <textarea
                    id="order-notes"
                    rows={2}
                    value={customer.notes}
                    onChange={(e) => setCustomer((prev) => ({ ...prev, notes: e.target.value }))}
                    placeholder="Ex.: pão bem moreninho, troco para R$ 50..."
                    className="w-full resize-none rounded-xl border border-[#8e5725]/60 bg-[#1a0b04] px-3.5 py-2 text-sm text-white placeholder-[#9f7d54] focus:border-[#ffca28] focus:outline-none focus:ring-1 focus:ring-[#ffca28]"
                  />
                </div>

                {error && (
                  <p className="flex items-start gap-2 rounded-lg bg-[#5b1717] p-2.5 text-xs font-medium text-[#ffd8d8]">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>{error}</span>
                  </p>
                )}

                {configNotice && !whatsappReady && (
                  <div className="rounded-xl border border-[#ffca28]/50 bg-[#3f2209] p-3 text-xs leading-relaxed text-[#ffe9b5]">
                    <strong className="block text-[#ffca28]">Número de WhatsApp ainda não configurado</strong>
                    Edite <code className="rounded bg-black/30 px-1">whatsappNumber</code> em{' '}
                    <code className="rounded bg-black/30 px-1">src/data/bakeryData.ts</code> com o número real da padaria (ex.: 5511999999999). Enquanto isso, use o botão abaixo para copiar o pedido pronto!
                  </div>
                )}
              </form>
            </>
          )}
        </div>

        {/* Rodapé fixo com totais e CTA WhatsApp */}
        {items.length > 0 && (
          <div className="border-t border-[#f2b84b]/30 bg-[#2d1407] px-4 py-3.5 space-y-2.5">
            <div className="space-y-1 text-sm">
              <div className="flex justify-between text-[#e7cca0]">
                <span>Subtotal</span>
                <span className="tabular-nums">{formatBRL(subtotal)}</span>
              </div>
              {customer.fulfillment === 'entrega' && (
                <div className="flex justify-between text-[#e7cca0]">
                  <span>Taxa de entrega</span>
                  <span className="tabular-nums">{formatBRL(deliveryFee)}</span>
                </div>
              )}
              <div className="flex justify-between border-t border-[#f2b84b]/20 pt-1.5 text-base font-extrabold text-white">
                <span>Total</span>
                <span className="text-[#ffca28] tabular-nums">{formatBRL(total)}</span>
              </div>
            </div>

            <button
              type="submit"
              form="checkout-form"
              className="btn-green flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-extrabold text-white transition"
            >
              <WhatsAppIcon className="h-5 w-5" />
              <span>Enviar pedido pelo WhatsApp</span>
            </button>

            <button
              type="button"
              onClick={handleCopySummary}
              className="flex w-full items-center justify-center gap-1.5 rounded-full border border-[#f2b84b]/40 py-2 text-xs font-bold text-[#f7dca4] transition hover:bg-[#3f1d0b]"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-[#5ae439]" /> : <Copy className="h-3.5 w-3.5" />}
              <span>{copied ? 'Resumo copiado!' : 'Copiar resumo do pedido'}</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
