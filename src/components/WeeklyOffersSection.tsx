import { HIGHLIGHT_BASKET_IMAGE, type Product } from '../data/bakeryData';
import { ProductCarousel } from './ProductCarousel';

interface WeeklyOffersSectionProps {
  offers: Product[];
  onAddToCart: (product: Product) => void;
  onSelectProduct: (product: Product) => void;
  justAddedId: string | null;
  showCarousel: boolean;
  onToggleCarousel: () => void;
}

export function WeeklyOffersSection({
  offers,
  onAddToCart,
  onSelectProduct,
  justAddedId,
  showCarousel,
  onToggleCarousel,
}: WeeklyOffersSectionProps) {
  return (
    <section id="ofertas" aria-label="Destaques da Semana" className="space-y-3">
      {/* Faixa promocional idêntica à referência */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#2c1306] via-[#3c1b09] to-[#271106] px-2 py-3 shadow-[0_6px_18px_rgba(0,0,0,0.45)] ring-1 ring-[#9c6122]/35 sm:px-5 sm:py-4">
        <div className="flex items-center justify-between gap-2 sm:gap-4">
          {/* Cesta de pão de queijo à esquerda */}
          <div className="relative h-20 w-24 shrink-0 overflow-hidden rounded-xl shadow-lg ring-1 ring-[#f2b84b]/40 sm:h-24 sm:w-32">
            <img
              src={HIGHLIGHT_BASKET_IMAGE}
              alt="Cesta de Pão de Queijo quentinho"
              loading="lazy"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </div>

          {/* Texto central */}
          <div className="min-w-0 flex-1 text-center">
            <h2 className="font-display italic font-bold text-[1.45rem] leading-[1.05] text-[#ffcb2e] text-shadow-logo sm:text-[1.95rem]">
              Destaques da Semana
            </h2>
            <p className="mt-1 text-[11.5px] font-semibold leading-snug text-[#fff6e3] sm:text-[14px]">
              Pão de Queijo e Bolo de Milho
            </p>
            <p className="font-display italic text-[1rem] leading-tight text-[#ffcb2e] sm:text-[1.25rem]">
              com preço especial!
            </p>
          </div>

          {/* Selo vermelho inclinado "Aproveite!" */}
          <button
            type="button"
            onClick={onToggleCarousel}
            aria-expanded={showCarousel}
            className="promo-tag relative shrink-0 -rotate-6 rounded-md px-2.5 py-2.5 text-center transition hover:scale-105 hover:-rotate-3 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffca28] sm:px-4 sm:py-3"
          >
            <span className="pointer-events-none absolute inset-1 rounded-[3px] border border-dashed border-[#ffd8d8]/65" />
            <span className="relative block font-display italic font-bold text-[1.1rem] leading-none text-white sm:text-[1.35rem]">
              Aproveite!
            </span>
            <span className="relative mx-auto mt-1 block h-[3px] w-10 rounded-full bg-[#ffca28]" />
          </button>
        </div>
      </div>

      {/* Carrossel horizontal de ofertas da semana */}
      {showCarousel && (
        <ProductCarousel
          id="carrossel-ofertas"
          title="Ofertas da Semana"
          products={offers}
          onAddToCart={onAddToCart}
          onSelectProduct={onSelectProduct}
          variant="wood"
          justAddedId={justAddedId}
        />
      )}
    </section>
  );
}
