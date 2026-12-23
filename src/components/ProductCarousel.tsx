import { useRef, useState, useEffect, useCallback, type PointerEvent } from 'react';
import { ChevronLeft, ChevronRight, Plus, Check } from 'lucide-react';
import { type Product } from '../data/bakeryData';
import { formatBRL } from '../utils/format';

interface ProductCarouselProps {
  id: string;
  title: string;
  products: Product[];
  onAddToCart: (product: Product) => void;
  onSelectProduct: (product: Product) => void;
  variant?: 'cream' | 'wood';
  justAddedId: string | null;
}

export function ProductCarousel({
  id,
  title,
  products,
  onAddToCart,
  onSelectProduct,
  variant = 'cream',
  justAddedId,
}: ProductCarouselProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeDot, setActiveDot] = useState(0);
  const [pageCount, setPageCount] = useState(3);
  const dragState = useRef({
    isDown: false,
    startX: 0,
    scrollLeft: 0,
    moved: false,
  });

  const updateScrollState = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    const computedPages = Math.max(
      1,
      Math.min(Math.max(products.length - 1, 1), Math.ceil(el.scrollWidth / Math.max(el.clientWidth * 0.75, 1))),
    );
    setPageCount(maxScroll <= 4 ? 1 : Math.max(3, computedPages));
    if (maxScroll <= 4) {
      setActiveDot(0);
      return;
    }
    const progress = el.scrollLeft / maxScroll;
    const dotIndex = Math.round(progress * (Math.max(3, computedPages) - 1));
    setActiveDot(Math.min(Math.max(dotIndex, 0), Math.max(3, computedPages) - 1));
  }, [products.length]);

  useEffect(() => {
    updateScrollState();
    const el = scrollRef.current;
    if (!el) return;
    window.addEventListener('resize', updateScrollState);
    return () => window.removeEventListener('resize', updateScrollState);
  }, [updateScrollState]);

  const scrollByStep = (direction: -1 | 1) => {
    const el = scrollRef.current;
    if (!el) return;
    const step = Math.max(el.clientWidth * 0.68, 180);
    el.scrollBy({ left: direction * step, behavior: 'smooth' });
  };

  const scrollToDot = (index: number) => {
    const el = scrollRef.current;
    if (!el) return;
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    const target = pageCount <= 1 ? 0 : (maxScroll * index) / (pageCount - 1);
    el.scrollTo({ left: target, behavior: 'smooth' });
  };

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    const el = scrollRef.current;
    if (!el) return;
    dragState.current = {
      isDown: true,
      startX: e.pageX,
      scrollLeft: el.scrollLeft,
      moved: false,
    };
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!dragState.current.isDown || e.pointerType !== 'mouse') return;
    const el = scrollRef.current;
    if (!el) return;
    const walk = (e.pageX - dragState.current.startX) * 1.15;
    if (Math.abs(walk) > 6) {
      dragState.current.moved = true;
    }
    el.scrollLeft = dragState.current.scrollLeft - walk;
  };

  const handlePointerUp = () => {
    dragState.current.isDown = false;
    window.setTimeout(() => {
      dragState.current.moved = false;
    }, 40);
  };

  const isCream = variant === 'cream';

  return (
    <section
      id={id}
      aria-label={title}
      className={
        isCream
          ? 'cream-panel relative rounded-[20px] px-3 pt-3 pb-3 sm:px-5 sm:pt-4 sm:pb-3.5 border border-[#e7be79]/70'
          : 'relative rounded-[18px] bg-[#210f06]/90 border border-[#d6962a]/35 px-3 pt-3 pb-3 sm:px-5 sm:pt-4 sm:pb-3.5'
      }
    >
      {/* Cabeçalho com linhas decorativas laterais */}
      <div className="mb-2.5 flex items-center justify-center gap-3 px-2 sm:mb-3">
        <span
          aria-hidden="true"
          className={`h-[1.5px] flex-1 max-w-[110px] ${
            isCream ? 'bg-[#633213]/65' : 'bg-[#f5be3b]/55'
          }`}
        />
        <h2
          className={`font-display italic font-bold text-center leading-none whitespace-nowrap ${
            isCream
              ? 'text-[1.6rem] sm:text-[2rem] text-[#351708]'
              : 'text-[1.45rem] sm:text-[1.8rem] text-[#ffcb2e]'
          }`}
        >
          {title}
        </h2>
        <span
          aria-hidden="true"
          className={`h-[1.5px] flex-1 max-w-[110px] ${
            isCream ? 'bg-[#633213]/65' : 'bg-[#f5be3b]/55'
          }`}
        />
      </div>

      {/* Área do carrossel com setas laterais */}
      <div className="relative">
        <button
          type="button"
          onClick={() => scrollByStep(-1)}
          aria-label={`Ver itens anteriores de ${title}`}
          className="absolute -left-2.5 top-[42%] z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#fff3d6]/90 bg-[#321608] text-white shadow-lg transition hover:bg-[#4b220d] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffca28] sm:-left-3 sm:h-10 sm:w-10"
        >
          <ChevronLeft className="h-5 w-5" strokeWidth={2.8} />
        </button>

        <div
          ref={scrollRef}
          onScroll={updateScrollState}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerUp}
          className="no-scrollbar flex cursor-grab snap-x snap-mandatory gap-2 overflow-x-auto px-1 pb-1 pt-0.5 active:cursor-grabbing sm:gap-3"
        >
          {products.map((product) => {
            const isAdded = justAddedId === product.id;
            return (
              <article
                key={product.id}
                className="group relative flex w-[38vw] max-w-[152px] shrink-0 snap-start flex-col overflow-hidden rounded-[12px] bg-[#2a1207] shadow-[0_4px_10px_rgba(32,12,2,0.45)] ring-1 ring-[#4b2410]/40 transition-transform duration-200 hover:-translate-y-0.5 sm:w-[196px] sm:max-w-none"
              >
                {/* Imagem apetitosa do produto */}
                <button
                  type="button"
                  onClick={() => {
                    if (!dragState.current.moved) {
                      onSelectProduct(product);
                    }
                  }}
                  aria-label={`Ver detalhes de ${product.name}`}
                  className="relative aspect-[16/11] w-full overflow-hidden bg-[#40200f] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#ffca28]"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    draggable={false}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  {product.offerTag && (
                    <span className="absolute left-1.5 top-1.5 rounded bg-[#b91414]/95 px-1.5 py-0.5 text-[10px] font-bold tracking-tight text-white shadow">
                      {product.offerTag}
                    </span>
                  )}
                </button>

                {/* Faixa marrom-escura inferior fiel à referência */}
                <div className="flex flex-1 flex-col justify-between bg-gradient-to-b from-[#3d1b0a] to-[#230e04] px-2 py-1.5 sm:px-2.5 sm:py-2">
                  <button
                    type="button"
                    onClick={() => {
                      if (!dragState.current.moved) {
                        onSelectProduct(product);
                      }
                    }}
                    className="w-full text-center focus-visible:outline-none"
                  >
                    <h3 className="truncate text-[12px] font-bold leading-tight text-[#fff9ec] sm:text-[13.5px]">
                      {product.name}
                    </h3>
                  </button>

                  <div className="mt-1 flex items-center justify-between gap-1">
                    <div className="min-w-0 leading-none">
                      {product.originalPrice && (
                        <span className="block text-[9.5px] font-medium text-[#e4be83]/80 line-through tabular-nums">
                          {formatBRL(product.originalPrice)}
                        </span>
                      )}
                      <span className="block text-[11.5px] font-extrabold text-[#ffcb2e] tabular-nums sm:text-[12.5px]">
                        {formatBRL(product.price)}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onAddToCart(product);
                      }}
                      aria-label={`Adicionar ${product.name} ao carrinho`}
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition active:scale-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:h-8 sm:w-8 ${
                        isAdded
                          ? 'bg-[#28950e] text-white'
                          : 'bg-[#ffca28] text-[#2c1408] hover:bg-[#ffd857]'
                      }`}
                    >
                      {isAdded ? (
                        <Check className="h-4 w-4" strokeWidth={3} />
                      ) : (
                        <Plus className="h-4 w-4" strokeWidth={3} />
                      )}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => scrollByStep(1)}
          aria-label={`Ver próximos itens de ${title}`}
          className="absolute -right-2.5 top-[42%] z-20 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#fff3d6]/90 bg-[#321608] text-white shadow-lg transition hover:bg-[#4b220d] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffca28] sm:-right-3 sm:h-10 sm:w-10"
        >
          <ChevronRight className="h-5 w-5" strokeWidth={2.8} />
        </button>
      </div>

      {/* Indicadores (bolinhas) clicáveis */}
      {pageCount > 1 && (
        <div
          className="mt-2 flex items-center justify-center gap-2"
          role="tablist"
          aria-label={`Páginas de ${title}`}
        >
          {Array.from({ length: pageCount }).map((_, idx) => {
            const active = idx === activeDot;
            return (
              <button
                key={idx}
                type="button"
                role="tab"
                aria-selected={active}
                aria-label={`Ir para página ${idx + 1} de ${title}`}
                onClick={() => scrollToDot(idx)}
                className={`h-2.5 w-2.5 rounded-full transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffca28] ${
                  active
                    ? isCream
                      ? 'scale-110 bg-[#381909]'
                      : 'scale-110 bg-[#ffca28]'
                    : isCream
                      ? 'bg-[#caa06f]/70 hover:bg-[#8a572c]'
                      : 'bg-[#7d4924] hover:bg-[#c58a3b]'
                }`}
              />
            );
          })}
        </div>
      )}
    </section>
  );
}
