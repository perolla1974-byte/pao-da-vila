import { useState, useMemo, useEffect } from 'react';
import {
  ShoppingCart,
  ChevronRight,
  Menu,
  CheckCircle2,
  Clock,
  MapPin,
  Star,
  Calendar,
  Instagram,
  Facebook,
  Check,
} from 'lucide-react';
import {
  STORE_CONFIG,
  HERO_IMAGE,
  CATEGORY_FILTERS,
  PRODUCTS,
  WEEKLY_OFFERS,
  type CategoryId,
  type Product,
} from './data/bakeryData';
import {
  formatBRL,
  getStoreOpenStatus,
  type CartItem,
} from './utils/format';
import {
  WheatIcon,
  ChefHatIcon,
  BreadNavIcon,
  WhatsAppIcon,
} from './components/BrandMarks';
import { ProductCarousel } from './components/ProductCarousel';
import { WeeklyOffersSection } from './components/WeeklyOffersSection';
import { CartDrawer } from './components/CartDrawer';
import { MenuDrawer, ProductModal, ReviewsModal } from './components/Overlays';

const CART_STORAGE_KEY = 'pao-da-vila-cart-v1';

export default function App() {
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const raw = localStorage.getItem(CART_STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw) as { id: string; quantity: number }[];
      return parsed
        .map((entry) => {
          const product = PRODUCTS.find((p) => p.id === entry.id);
          return product ? { product, quantity: Math.max(1, entry.quantity) } : null;
        })
        .filter((item): item is CartItem => item !== null);
    } catch {
      return [];
    }
  });

  const [activeCategory, setActiveCategory] = useState<CategoryId>('todos');
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [reviewsOpen, setReviewsOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [showOffersCarousel, setShowOffersCarousel] = useState(true);
  const [justAddedId, setJustAddedId] = useState<string | null>(null);
  const [addressCopied, setAddressCopied] = useState(false);

  const openStatus = useMemo(() => getStoreOpenStatus(), []);

  useEffect(() => {
    try {
      localStorage.setItem(
        CART_STORAGE_KEY,
        JSON.stringify(cart.map((item) => ({ id: item.product.id, quantity: item.quantity }))),
      );
    } catch {
      // ignora erro de armazenamento local
    }
  }, [cart]);

  const breads = useMemo(() => PRODUCTS.filter((p) => p.category === 'paes'), []);
  const savories = useMemo(() => PRODUCTS.filter((p) => p.category === 'salgados'), []);
  const sweets = useMemo(() => PRODUCTS.filter((p) => p.category === 'doces'), []);

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart],
  );
  const cartTotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
    [cart],
  );

  const addToCart = (product: Product, quantity = 1) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item,
        );
      }
      return [...prev, { product, quantity }];
    });
    setJustAddedId(product.id);
    window.setTimeout(() => {
      setJustAddedId((curr) => (curr === product.id ? null : curr));
    }, 950);
  };

  const updateCartQty = (productId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity + delta }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const clearCart = () => setCart([]);

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleCopyAddress = async () => {
    const full = `${STORE_CONFIG.addressLine1} — ${STORE_CONFIG.addressLine2}, ${STORE_CONFIG.cityState}`;
    try {
      await navigator.clipboard.writeText(full);
      setAddressCopied(true);
      window.setTimeout(() => setAddressCopied(false), 2200);
    } catch {
      // ignora erro se clipboard não permitido
    }
  };

  const showBreads = activeCategory === 'todos' || activeCategory === 'paes';
  const showSavories = activeCategory === 'todos' || activeCategory === 'salgados';
  const showSweets = activeCategory === 'todos' || activeCategory === 'doces';
  const showOffers = activeCategory === 'todos' || activeCategory === 'ofertas';

  return (
    <div id="topo" className="min-h-screen w-full wood-surface">
      {/* Container vertical mobile-first com presença refinada em desktop */}
      <div className="mx-auto min-h-screen w-full max-w-[740px] bg-[#241006]/40 shadow-[0_0_80px_rgba(0,0,0,0.85)]">
        {/* ==================== 1 & 2. CABEÇALHO + CAPA ==================== */}
        <header className="relative overflow-hidden bg-[#1e0c04]">
          {/* Fotografia de capa com cesta de pães quentinhos */}
          <img
            src={HERO_IMAGE}
            alt="Cesta de pães franceses frescos saindo vapor na Pão da Vila"
            referrerPolicy="no-referrer"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[76%_62%] sm:object-[78%_55%]"
          />

          {/* Scrim horizontal para ocultar emenda e garantir contraste máximo */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, #1b0b04 0%, #220e05 32%, rgba(34,14,5,0.86) 46%, rgba(34,14,5,0.34) 60%, rgba(20,8,2,0.08) 78%, rgba(20,8,2,0.18) 100%)',
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#2a1207] via-[#2a1207]/60 to-transparent"
          />

          {/* Vapor animado sutil sobre os pães */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-[16%] top-[28%] flex gap-3 opacity-70 sm:right-[19%]"
          >
            <span className="steam-wisp h-14 w-3 rounded-full bg-white/30 blur-md" />
            <span
              className="steam-wisp h-16 w-4 rounded-full bg-white/25 blur-md"
              style={{ animationDelay: '1.4s' }}
            />
            <span
              className="steam-wisp h-12 w-3 rounded-full bg-white/25 blur-md"
              style={{ animationDelay: '2.7s' }}
            />
          </div>

          <div className="relative z-10 px-3.5 pb-6 pt-3 sm:px-6 sm:pb-8 sm:pt-4">
            {/* Barra superior: Logo + Indicador Aberto + Carrinho + Menu */}
            <div className="flex items-start justify-between gap-2">
              {/* Logotipo fiel à referência */}
              <a
                href="#topo"
                onClick={(e) => {
                  e.preventDefault();
                  setActiveCategory('todos');
                  scrollToSection('topo');
                }}
                className="flex shrink-0 items-center gap-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffca28]"
              >
                <WheatIcon className="mt-2 h-11 w-7 shrink-0 sm:h-14 sm:w-9" />
                <div className="flex flex-col items-center leading-none">
                  <ChefHatIcon className="-mb-1.5 h-7 w-12 sm:-mb-2 sm:h-8 sm:w-14" />
                  <span className="font-display italic font-bold text-[1.95rem] leading-none tracking-tight text-white text-shadow-logo sm:text-[2.65rem]">
                    {STORE_CONFIG.name}
                  </span>
                  <div className="mt-1 flex w-full items-center gap-1.5">
                    <span className="h-[1px] flex-1 bg-[#ffca28]/80" />
                    <span className="text-[8.5px] font-bold tracking-[0.14em] text-[#ffca28] whitespace-nowrap sm:text-[10px]">
                      {STORE_CONFIG.subtitle}
                    </span>
                    <span className="h-[1px] flex-1 bg-[#ffca28]/80" />
                  </div>
                </div>
              </a>

              {/* Controles à direita: Status + Carrinho + Menu */}
              <div className="mt-1 flex items-center gap-1.5 sm:gap-2">
                <button
                  type="button"
                  onClick={() => scrollToSection('informacoes')}
                  className={`flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1.5 text-left text-white shadow-lg transition hover:brightness-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffca28] sm:px-3.5 ${
                    openStatus.isOpen
                      ? 'btn-green border border-[#9bff7d]/45'
                      : 'border border-[#f5c78a]/40 bg-[#6e2414]'
                  }`}
                >
                  {openStatus.isOpen ? (
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-white sm:h-5 sm:w-5" />
                  ) : (
                    <Clock className="h-4 w-4 shrink-0 text-[#ffca28] sm:h-5 sm:w-5" />
                  )}
                  <span className="leading-[1.05]">
                    <span className="block text-[11px] font-extrabold whitespace-nowrap sm:text-[12.5px]">
                      {openStatus.headline}
                    </span>
                    <span className="block text-[9px] font-semibold text-white/95 whitespace-nowrap sm:text-[10px]">
                      {openStatus.detail}
                    </span>
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setCartOpen(true)}
                  aria-label={`Abrir carrinho com ${cartCount} itens`}
                  className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#c3873a]/50 bg-[#2d1307]/85 text-[#ffca28] shadow-lg backdrop-blur-sm transition hover:bg-[#431d0b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffca28] sm:h-11 sm:w-11"
                >
                  <ShoppingCart className="h-5 w-5" />
                  {cartCount > 0 && (
                    <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-[20px] items-center justify-center rounded-full bg-[#ffca28] px-1 text-[10px] font-extrabold text-[#2c1408] shadow tabular-nums">
                      {cartCount}
                    </span>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => setMenuOpen(true)}
                  aria-label="Abrir menu"
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#c3873a]/50 bg-[#2d1307]/85 text-white shadow-lg backdrop-blur-sm transition hover:bg-[#431d0b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffca28] sm:h-11 sm:w-11"
                >
                  <Menu className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Slogan + Botão principal */}
            <div className="mt-6 max-w-[63%] sm:mt-10 sm:max-w-[58%]">
              <h1 className="text-[1.65rem] font-extrabold leading-[1.08] tracking-tight text-white text-shadow-hero text-balance sm:text-[2.45rem]">
                O sabor de um{' '}
                <span className="block">
                  dia{' '}
                  <span className="text-[#ffca28]">bem começado!</span>
                </span>
              </h1>

              <p className="mt-2.5 text-[12.5px] font-medium leading-snug text-[#fff3dd] text-shadow-hero sm:text-[15.5px]">
                Pães fresquinhos, doces especiais e aquele café que abraça.
              </p>

              <button
                type="button"
                onClick={() => {
                  if (cartCount > 0) {
                    setCartOpen(true);
                  } else {
                    scrollToSection('cardapio');
                  }
                }}
                className="btn-gold mt-4 inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-[13.5px] font-extrabold text-[#240f05] transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:mt-5 sm:px-6 sm:py-3 sm:text-[15.5px]"
              >
                <ShoppingCart className="h-4 w-4 shrink-0 sm:h-5 sm:w-5" strokeWidth={2.5} />
                <span className="whitespace-nowrap">Faça seu pedido</span>
                <ChevronRight className="h-4 w-4 shrink-0 sm:h-5 sm:w-5" strokeWidth={3} />
              </button>
            </div>
          </div>
        </header>

        {/* ==================== 3. BARRA DE NAVEGAÇÃO ==================== */}
        <main className="wood-surface space-y-3.5 px-2.5 pb-8 pt-2 sm:space-y-4 sm:px-4 sm:pt-3">
          <nav
            aria-label="Acesso rápido"
            className="grid grid-cols-4 overflow-hidden rounded-2xl border border-[#b9813a]/60 bg-[#2b1207]/95 shadow-[0_6px_16px_rgba(0,0,0,0.45)]"
          >
            <button
              type="button"
              onClick={() => scrollToSection('cardapio')}
              className="flex min-h-[68px] flex-col items-center justify-center gap-1.5 border-r border-[#9a672e]/45 px-1.5 py-2.5 text-center transition hover:bg-[#3f1c0b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#ffca28]"
            >
              <BreadNavIcon className="h-5 w-7 sm:h-6 sm:w-8" />
              <span className="text-[10.5px] font-bold leading-tight text-[#fff7e6] sm:text-[12px]">
                Cardápio
              </span>
            </button>

            <button
              type="button"
              onClick={() => scrollToSection('informacoes')}
              className="flex min-h-[68px] flex-col items-center justify-center gap-1.5 border-r border-[#9a672e]/45 px-1.5 py-2.5 text-center transition hover:bg-[#3f1c0b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#ffca28]"
            >
              <MapPin className="h-5 w-5 text-[#ffca28] sm:h-6 sm:w-6" strokeWidth={2.3} />
              <span className="text-[10.5px] font-bold leading-tight text-[#fff7e6] sm:text-[12px]">
                Nossa Localização
              </span>
            </button>

            <button
              type="button"
              onClick={() => scrollToSection('informacoes')}
              className="flex min-h-[68px] flex-col items-center justify-center gap-1.5 border-r border-[#9a672e]/45 px-1.5 py-2.5 text-center transition hover:bg-[#3f1c0b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#ffca28]"
            >
              <Clock className="h-5 w-5 text-[#ffca28] sm:h-6 sm:w-6" strokeWidth={2.3} />
              <span className="text-[10.5px] font-bold leading-tight text-[#fff7e6] sm:text-[12px]">
                Horário de Funcionamento
              </span>
            </button>

            <button
              type="button"
              onClick={() => setReviewsOpen(true)}
              className="flex min-h-[68px] flex-col items-center justify-center gap-1.5 px-1.5 py-2.5 text-center transition hover:bg-[#3f1c0b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#ffca28]"
            >
              <Star className="h-5 w-5 fill-[#ffca28] text-[#ffca28] sm:h-6 sm:w-6" />
              <span className="text-[10.5px] font-bold leading-tight text-[#fff7e6] sm:text-[12px]">
                Avaliações
              </span>
            </button>
          </nav>

          {/* Filtro rápido de categorias harmonizado em marrom e dourado */}
          <div
            id="cardapio"
            role="group"
            aria-label="Filtrar categorias do cardápio"
            className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-0.5 sm:justify-center sm:gap-2"
          >
            {CATEGORY_FILTERS.map((cat) => {
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`shrink-0 rounded-full px-3.5 py-1.5 text-[12px] font-bold whitespace-nowrap transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffca28] ${
                    active
                      ? 'bg-[#ffca28] text-[#2c1408] shadow'
                      : 'border border-[#b8823c]/45 bg-[#2a1207]/85 text-[#f6dfb0] hover:bg-[#411d0b]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          {/* ==================== 4. CARROSSEL DE PÃES ==================== */}
          {showBreads && (
            <ProductCarousel
              id="paes"
              title="Nossos Pães"
              products={breads}
              onAddToCart={(p) => addToCart(p, 1)}
              onSelectProduct={setSelectedProduct}
              justAddedId={justAddedId}
            />
          )}

          {/* ==================== 5. CARROSSEL DE SALGADOS ==================== */}
          {showSavories && (
            <ProductCarousel
              id="salgados"
              title="Salgados Deliciosos"
              products={savories}
              onAddToCart={(p) => addToCart(p, 1)}
              onSelectProduct={setSelectedProduct}
              justAddedId={justAddedId}
            />
          )}

          {/* ==================== 6. CARROSSEL DE BOLOS E DOCES ==================== */}
          {showSweets && (
            <ProductCarousel
              id="doces"
              title="Bolos e Doces"
              products={sweets}
              onAddToCart={(p) => addToCart(p, 1)}
              onSelectProduct={setSelectedProduct}
              justAddedId={justAddedId}
            />
          )}

          {/* ==================== 7. DESTAQUES / OFERTAS DA SEMANA ==================== */}
          {showOffers && (
            <WeeklyOffersSection
              offers={WEEKLY_OFFERS}
              onAddToCart={(p) => addToCart(p, 1)}
              onSelectProduct={setSelectedProduct}
              justAddedId={justAddedId}
              showCarousel={showOffersCarousel || activeCategory === 'ofertas'}
              onToggleCarousel={() => setShowOffersCarousel((prev) => !prev)}
            />
          )}

          {/* ==================== 8. ENDEREÇO E FUNCIONAMENTO ==================== */}
          <section
            id="informacoes"
            aria-label="Endereço e horário de funcionamento"
            className="grid grid-cols-1 gap-3 border-y border-[#b87e34]/45 py-3.5 sm:grid-cols-3 sm:gap-2"
          >
            <div className="flex items-center gap-2.5 px-2 sm:justify-center">
              <MapPin className="h-6 w-6 shrink-0 text-[#ffca28]" strokeWidth={2.2} />
              <div className="text-[12px] leading-tight">
                <a
                  href={STORE_CONFIG.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-white hover:text-[#ffca28] hover:underline"
                >
                  {STORE_CONFIG.addressLine1}
                </a>
                <div className="flex items-center gap-2 text-[#f1d9ad]">
                  <span>{STORE_CONFIG.addressLine2}</span>
                  <button
                    type="button"
                    onClick={handleCopyAddress}
                    className="inline-flex items-center gap-0.5 text-[10.5px] font-semibold text-[#ffca28] underline-offset-2 hover:underline"
                  >
                    {addressCopied ? (
                      <>
                        <Check className="h-3 w-3" />
                        <span>Copiado</span>
                      </>
                    ) : (
                      <span>Copiar</span>
                    )}
                  </button>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2.5 px-2 sm:justify-center sm:border-l sm:border-[#8e5d28]/45">
              <Clock className="h-6 w-6 shrink-0 text-[#ffca28]" strokeWidth={2.2} />
              <div className="text-[12px] leading-tight">
                <p className="font-medium text-[#f1d9ad]">
                  {STORE_CONFIG.hours.weekdayLabel}
                </p>
                <p className="font-extrabold text-white">
                  {STORE_CONFIG.hours.weekdayText}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2.5 px-2 sm:justify-center sm:border-l sm:border-[#8e5d28]/45">
              <Calendar className="h-6 w-6 shrink-0 text-[#ffca28]" strokeWidth={2.2} />
              <div className="text-[12px] leading-tight">
                <p className="font-medium text-[#f1d9ad]">
                  {STORE_CONFIG.hours.sundayLabel}
                </p>
                <p className="font-extrabold text-white">
                  {STORE_CONFIG.hours.sundayText}
                </p>
              </div>
            </div>
          </section>

          {/* ==================== 9. BOTÃO DESTACADO WHATSAPP ==================== */}
          <div className="flex justify-center px-2 pt-1">
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="btn-green inline-flex w-full max-w-[440px] items-center justify-center gap-2.5 rounded-full border border-[#8cf56e]/40 px-5 py-3.5 text-[14.5px] font-extrabold text-white transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ffca28] sm:text-[16px]"
            >
              <WhatsAppIcon className="h-6 w-6 shrink-0" />
              <span className="truncate">Faça seu pedido pelo WhatsApp</span>
              <ChevronRight className="h-5 w-5 shrink-0" strokeWidth={2.8} />
            </button>
          </div>

          {/* ==================== 10. RODAPÉ COM REDES SOCIAIS ==================== */}
          <footer className="space-y-4 pb-16 pt-2 text-center sm:pb-6">
            <div className="flex items-center justify-center gap-2.5 px-2">
              <span className="h-[1px] flex-1 bg-[#c58e3b]/55" />
              <p className="font-display italic text-[1rem] leading-snug text-[#ffdd96] sm:text-[1.15rem]">
                {STORE_CONFIG.motto}
              </p>
              <span className="h-[1px] flex-1 bg-[#c58e3b]/55" />
            </div>

            <div className="flex items-center justify-center gap-3">
              <a
                href={STORE_CONFIG.social.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram da Pão da Vila"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#d69b3a]/45 bg-[#361809] text-[#ffca28] transition hover:bg-[#ffca28] hover:text-[#2c1408]"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href={STORE_CONFIG.social.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook da Pão da Vila"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#d69b3a]/45 bg-[#361809] text-[#ffca28] transition hover:bg-[#ffca28] hover:text-[#2c1408]"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <button
                type="button"
                onClick={() => setCartOpen(true)}
                aria-label="Pedir pelo WhatsApp"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#8cf56e]/40 bg-[#1f7d0a] text-white transition hover:bg-[#2aa110]"
              >
                <WhatsAppIcon className="h-5 w-5" />
              </button>
            </div>

            <p className="text-[11px] text-[#caa97c]">
              © {new Date().getFullYear()} {STORE_CONFIG.name} · {STORE_CONFIG.phoneDisplay}
            </p>
          </footer>
        </main>
      </div>

      {/* Barra compacta inferior quando há itens no carrinho (≤ 10% altura mobile) */}
      {cartCount > 0 && !cartOpen && (
        <div className="fixed inset-x-0 bottom-3 z-40 flex justify-center px-3">
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            className="btn-gold flex w-full max-w-[460px] items-center justify-between rounded-full border border-[#fff2b3]/80 px-4 py-2.5 text-[#261005] shadow-[0_8px_24px_rgba(0,0,0,0.6)] transition"
          >
            <span className="flex items-center gap-2 text-sm font-extrabold">
              <ShoppingCart className="h-4 w-4" />
              <span>
                {cartCount} {cartCount === 1 ? 'item' : 'itens'} no pedido
              </span>
            </span>
            <span className="flex items-center gap-1 text-sm font-extrabold tabular-nums">
              <span>{formatBRL(cartTotal)}</span>
              <ChevronRight className="h-4 w-4" />
            </span>
          </button>
        </div>
      )}

      {/* Drawers e Modais */}
      <MenuDrawer
        open={menuOpen}
        cartCount={cartCount}
        onClose={() => setMenuOpen(false)}
        onNavigate={scrollToSection}
        onOpenCart={() => setCartOpen(true)}
        onOpenReviews={() => setReviewsOpen(true)}
      />

      <CartDrawer
        open={cartOpen}
        items={cart}
        onClose={() => setCartOpen(false)}
        onUpdateQty={updateCartQty}
        onRemoveItem={removeFromCart}
        onClearCart={clearCart}
      />

      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAdd={(product, qty) => addToCart(product, qty)}
      />

      <ReviewsModal
        open={reviewsOpen}
        onClose={() => setReviewsOpen(false)}
        onOrderClick={() => setCartOpen(true)}
      />
    </div>
  );
}
