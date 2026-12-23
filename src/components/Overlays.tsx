import { useState } from 'react';
import { X, Star, MapPin, Clock, ShoppingCart, Plus, Minus, ExternalLink } from 'lucide-react';
import { STORE_CONFIG, SAMPLE_REVIEWS, type Product } from '../data/bakeryData';
import { formatBRL } from '../utils/format';
import { WhatsAppIcon } from './BrandMarks';

interface MenuDrawerProps {
  open: boolean;
  cartCount: number;
  onClose: () => void;
  onNavigate: (sectionId: string) => void;
  onOpenCart: () => void;
  onOpenReviews: () => void;
}

export function MenuDrawer({
  open,
  cartCount,
  onClose,
  onNavigate,
  onOpenCart,
  onOpenReviews,
}: MenuDrawerProps) {
  if (!open) return null;

  const links = [
    { label: 'Início', id: 'topo' },
    { label: 'Nossos Pães', id: 'paes' },
    { label: 'Salgados Deliciosos', id: 'salgados' },
    { label: 'Bolos e Doces', id: 'doces' },
    { label: 'Destaques da Semana', id: 'ofertas' },
    { label: 'Endereço e Horários', id: 'informacoes' },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Menu de navegação"
      onClick={onClose}
    >
      <nav
        className="flex h-full w-72 max-w-[85vw] flex-col bg-[#241006] text-[#fff6e3] shadow-2xl ring-1 ring-[#f2b84b]/35"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#f2b84b]/25 bg-[#311608] px-4 py-3.5">
          <span className="font-display italic text-2xl font-bold text-[#ffca28]">
            {STORE_CONFIG.name}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar menu"
            className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#47210d] text-white hover:bg-[#5e2d13]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
          {links.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                onClose();
                onNavigate(item.id);
              }}
              className="flex w-full items-center justify-between rounded-xl px-3.5 py-3 text-left text-sm font-semibold text-[#fff5df] transition hover:bg-[#3d1b0a] hover:text-[#ffca28]"
            >
              <span>{item.label}</span>
            </button>
          ))}
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenReviews();
            }}
            className="flex w-full items-center gap-2 rounded-xl px-3.5 py-3 text-left text-sm font-semibold text-[#fff5df] transition hover:bg-[#3d1b0a] hover:text-[#ffca28]"
          >
            <Star className="h-4 w-4 text-[#ffca28]" />
            <span>Avaliações de Clientes</span>
          </button>
        </div>

        <div className="border-t border-[#f2b84b]/25 p-4 space-y-2.5">
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenCart();
            }}
            className="btn-gold flex w-full items-center justify-center gap-2 rounded-full py-2.5 text-sm font-extrabold text-[#2c1408]"
          >
            <ShoppingCart className="h-4 w-4" />
            <span>Ver carrinho ({cartCount})</span>
          </button>
          <a
            href={STORE_CONFIG.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex w-full items-center justify-center gap-1.5 rounded-full border border-[#f2b84b]/35 py-2 text-xs font-semibold text-[#f3d499] hover:bg-[#3b1b0b]"
          >
            <MapPin className="h-3.5 w-3.5 text-[#ffca28]" />
            <span>Como chegar</span>
            <ExternalLink className="h-3 w-3" />
          </a>
          <div className="pt-1 text-center text-[11px] text-[#caa97c]">
            <Clock className="mr-1 inline h-3 w-3" />
            {STORE_CONFIG.hours.weekdayText} · Dom {STORE_CONFIG.hours.sundayText}
          </div>
        </div>
      </nav>
    </div>
  );
}

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAdd: (product: Product, quantity: number) => void;
}

export function ProductModal({ product, onClose, onAdd }: ProductModalProps) {
  const [qty, setQty] = useState(1);

  if (!product) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/75 p-0 backdrop-blur-[2px] sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
      onClick={() => {
        setQty(1);
        onClose();
      }}
    >
      <div
        className="w-full max-w-md overflow-hidden rounded-t-3xl bg-[#2a1307] text-[#fff6e3] shadow-2xl ring-1 ring-[#f2b84b]/40 sm:rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative aspect-[16/10] w-full bg-[#3c1b0a]">
          <img
            src={product.image}
            alt={product.name}
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover"
          />
          <button
            type="button"
            onClick={() => {
              setQty(1);
              onClose();
            }}
            aria-label="Fechar detalhes do produto"
            className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-sm transition hover:bg-black/80"
          >
            <X className="h-5 w-5" />
          </button>
          {product.offerTag && (
            <span className="absolute left-3 top-3 rounded-md bg-[#c51414] px-2.5 py-1 text-xs font-bold text-white shadow">
              {product.offerTag}
            </span>
          )}
        </div>

        <div className="space-y-3 p-5">
          <div>
            <p className="text-xs font-semibold text-[#e7be79]">{product.unit}</p>
            <h3 className="mt-0.5 font-display italic text-3xl font-bold leading-tight text-[#ffcb2e]">
              {product.name}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#f7e7cb]">
              {product.description}
            </p>
          </div>

          <div className="flex items-center justify-between border-t border-[#f2b84b]/20 pt-3">
            <div>
              {product.originalPrice && (
                <span className="block text-xs text-[#cfa978] line-through tabular-nums">
                  {formatBRL(product.originalPrice)}
                </span>
              )}
              <span className="text-2xl font-extrabold text-[#ffca28] tabular-nums">
                {formatBRL(product.price * qty)}
              </span>
            </div>

            <div className="flex items-center gap-2 rounded-full bg-[#1a0b04] p-1 ring-1 ring-[#f2b84b]/35">
              <button
                type="button"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                aria-label="Diminuir quantidade"
                className="flex h-9 w-9 items-center justify-center rounded-full text-[#ffca28] hover:bg-[#3a1a0a]"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="w-7 text-center text-sm font-extrabold tabular-nums">
                {qty}
              </span>
              <button
                type="button"
                onClick={() => setQty((q) => q + 1)}
                aria-label="Aumentar quantidade"
                className="flex h-9 w-9 items-center justify-center rounded-full text-[#ffca28] hover:bg-[#3a1a0a]"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              onAdd(product, qty);
              setQty(1);
              onClose();
            }}
            className="btn-gold flex w-full items-center justify-center gap-2 rounded-full py-3 text-sm font-extrabold text-[#2c1408] transition"
          >
            <ShoppingCart className="h-4 w-4" />
            <span>Adicionar ao carrinho</span>
          </button>
        </div>
      </div>
    </div>
  );
}

interface ReviewsModalProps {
  open: boolean;
  onClose: () => void;
  onOrderClick: () => void;
}

export function ReviewsModal({ open, onClose, onOrderClick }: ReviewsModalProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Avaliações dos clientes"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md overflow-hidden rounded-2xl bg-[#2a1307] text-[#fff6e3] shadow-2xl ring-1 ring-[#f2b84b]/40"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#f2b84b]/25 bg-[#351809] px-5 py-3.5">
          <div className="flex items-center gap-2">
            <Star className="h-5 w-5 fill-[#ffca28] text-[#ffca28]" />
            <h3 className="font-display italic text-2xl font-bold text-[#ffca28]">
              Avaliações
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar avaliações"
            className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#4b220d] text-white hover:bg-[#612d12]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="max-h-[65vh] space-y-3 overflow-y-auto p-5">
          {SAMPLE_REVIEWS.map((review) => (
            <article
              key={review.id}
              className="rounded-xl bg-[#fff4de] p-3.5 text-[#351708] shadow"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-extrabold">{review.author}</span>
                <div className="flex items-center gap-0.5 text-[#e89808]" aria-label={`${review.rating} de 5 estrelas`}>
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-current" />
                  ))}
                </div>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[#4f2812]">
                “{review.text}”
              </p>
              <span className="mt-1.5 block text-[11px] font-medium text-[#7e4d29]">
                {review.date}
              </span>
            </article>
          ))}
        </div>

        <div className="border-t border-[#f2b84b]/25 p-4">
          <button
            type="button"
            onClick={() => {
              onClose();
              onOrderClick();
            }}
            className="btn-green flex w-full items-center justify-center gap-2 rounded-full py-2.5 text-sm font-extrabold text-white"
          >
            <WhatsAppIcon className="h-4 w-4" />
            <span>Fazer meu pedido</span>
          </button>
        </div>
      </div>
    </div>
  );
}
