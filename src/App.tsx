import { useMemo, useState } from 'react';
import {
  ArrowRight,
  ExternalLink,
  Instagram,
  MapPin,
  MessageCircle,
  Plus,
  Search,
  ShieldCheck,
  ShoppingBag,
  Star,
} from 'lucide-react';
import { CartDrawer, CartItem } from './components/CartDrawer';
import { Navbar } from './components/Navbar';
import { ProductModal } from './components/ProductModal';
import { ResilientImage } from './components/ResilientImage';
import { formatBRL, Product, ProductCategory, PRODUCTS, STORE_INFO } from './data/storeData';

type CategoryFilter = 'todos' | ProductCategory;

const CATEGORY_TABS: { id: CategoryFilter; label: string }[] = [
  { id: 'todos', label: 'Todos' },
  { id: 'ps5', label: 'PlayStation 5' },
  { id: 'ps4', label: 'PlayStation 4' },
  { id: 'xbox360', label: 'Xbox 360' },
  { id: 'acessorios', label: 'Jogos e Controles' },
];

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('todos');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [justAddedKey, setJustAddedKey] = useState<string | null>(null);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((item) => {
      const matchesCategory = selectedCategory === 'todos' || item.category === selectedCategory;
      const matchesSearch =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.brand.toLowerCase().includes(query) ||
        item.categoryLabel.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const totalCartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const handleAddToCart = (product: Product, withDiscDrive = false) => {
    const key = `${product.id}-${withDiscDrive ? 'disc' : 'std'}`;
    setCartItems((prev) => {
      const existing = prev.find((entry) => entry.key === key);
      if (existing) {
        return prev.map((entry) =>
          entry.key === key ? { ...entry, quantity: entry.quantity + 1 } : entry
        );
      }
      return [...prev, { key, product, withDiscDrive, quantity: 1 }];
    });

    setJustAddedKey(product.id);
    window.setTimeout(() => {
      setJustAddedKey((curr) => (curr === product.id ? null : curr));
    }, 1600);
  };

  const handleUpdateQty = (key: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) => (item.key === key ? { ...item, quantity: item.quantity + delta } : item))
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (key: string) => {
    setCartItems((prev) => prev.filter((item) => item.key !== key));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  return (
    <div className="bg-brothers-grid min-h-screen text-zinc-100">
      <Navbar cartCount={totalCartCount} onOpenCart={() => setIsCartOpen(true)} />

      <main>
        {/* Seção 1: Hero — Identidade visual fiel à logo oficial Brothers Games */}
        <section id="inicio" className="border-b border-zinc-800/80">
          <div className="mx-auto max-w-[1280px] px-5 pt-10 pb-12 sm:px-8 lg:pt-14 lg:pb-16">
            <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
              <div className="bg-brothers-steel border-brothers-shield flex flex-col justify-between rounded-lg p-7 sm:p-10 lg:col-span-7">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs font-semibold tracking-wider text-zinc-400 uppercase">
                    <span>Baixo Guandu - ES</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#DC0A1E]">Loja Oficial</span>
                  </div>

                  <h1
                    className="font-display text-brothers-chrome mt-4 text-[clamp(2.5rem,4.4vw,4rem)] leading-[0.98] font-extrabold tracking-tight uppercase"
                    style={{ textWrap: 'balance' }}
                  >
                    Jogatina garantida com procedência e preço de brother.
                  </h1>

                  <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-300">
                    Consoles PlayStation 5, PlayStation 4 e Xbox 360 novos lacrados e seminovos revisados na bancada, além de jogos em mídia física, controles originais e colecionáveis em Baixo Guandu.
                  </p>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <a
                    href="#catalogo"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#DC0A1E] px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#b80819] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <span>Ver Catálogo de Consoles</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>

                  <a
                    href={STORE_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-zinc-700 bg-[#060608] px-6 py-3 text-sm font-semibold text-zinc-100 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-zinc-500 hover:bg-zinc-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC0A1E]"
                  >
                    <MessageCircle className="h-4 w-4 text-[#DC0A1E]" aria-hidden="true" />
                    <span>WhatsApp {STORE_INFO.phoneDisplay}</span>
                  </a>
                </div>
              </div>

              <div className="border-brothers-shield relative flex flex-col overflow-hidden rounded-lg bg-black lg:col-span-5">
                <div className="flex flex-1 items-center justify-center p-4 sm:p-6">
                  <ResilientImage
                    src={STORE_INFO.logoImage}
                    alt="Logo oficial Brothers Games - Jogatina Garantida!"
                    fallbackTitle="Brothers Games"
                    className="h-full max-h-[420px] w-full object-contain"
                  />
                </div>
                <div className="flex items-center justify-between border-t border-zinc-800/90 bg-[#08080b] px-5 py-3 text-xs text-zinc-400">
                  <span className="flex items-center gap-1.5 font-medium text-zinc-200">
                    <Star className="h-3.5 w-3.5 fill-[#DC0A1E] text-[#DC0A1E]" aria-hidden="true" />
                    <span>Jogatina Garantida!</span>
                  </span>
                  <span className="font-mono text-zinc-400">@brothersgames.oficial</span>
                </div>
              </div>
            </div>

            {/* Faixa de credibilidade em 4 colunas abaixo do split hero */}
            <div className="mt-8 grid grid-cols-1 gap-px overflow-hidden rounded-lg border border-zinc-800/90 bg-zinc-800/90 sm:grid-cols-2 lg:grid-cols-4">
              <div className="bg-[#0a0a0d] p-5">
                <p className="text-sm font-semibold text-white">Produtos de Qualidade</p>
                <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                  Consoles revisados, higienizados e testados na loja antes da entrega.
                </p>
              </div>
              <div className="bg-[#0a0a0d] p-5">
                <p className="text-sm font-semibold text-white">Até 12x no Cartão</p>
                <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                  Parcelamento facilitado ou desconto especial no pagamento à vista.
                </p>
              </div>
              <div className="bg-[#0a0a0d] p-5">
                <p className="text-sm font-semibold text-white">Atendimento Especializado</p>
                <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                  Orientação honesta para você escolher o console e os jogos ideais.
                </p>
              </div>
              <div className="bg-[#0a0a0d] p-5">
                <p className="text-sm font-semibold text-white">Compra Segura no Centro</p>
                <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                  Loja física em Baixo Guandu - ES na Rua Fritz Von Lutzow, 406.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Seção 2: Catálogo Oficial de Consoles e Acervo */}
        <section id="catalogo" className="border-b border-zinc-800/80 py-14 sm:py-16">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="text-xs font-semibold tracking-wider text-[#DC0A1E] uppercase">
                  Vitrine Oficial
                </p>
                <h2
                  className="font-display text-brothers-chrome mt-1.5 text-3xl font-extrabold tracking-tight uppercase sm:text-4xl"
                  style={{ textWrap: 'balance' }}
                >
                  Consoles, Jogos e Acessórios
                </h2>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <div className="relative">
                  <Search
                    className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-zinc-500"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Buscar PS5, PS4, Xbox..."
                    aria-label="Buscar produtos no catálogo"
                    className="h-10 w-full rounded-md border border-zinc-800 bg-[#0d0d11] pr-3.5 pl-10 text-sm text-white placeholder:text-zinc-500 focus:border-[#DC0A1E] focus:outline-none sm:w-60"
                  />
                </div>

                {totalCartCount > 0 && (
                  <button
                    type="button"
                    onClick={() => setIsCartOpen(true)}
                    className="inline-flex h-10 items-center justify-center gap-2 rounded-md border border-[#DC0A1E]/70 bg-[#DC0A1E]/15 px-4 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#DC0A1E] cursor-pointer"
                  >
                    <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Ver Sacola ({totalCartCount})</span>
                  </button>
                )}
              </div>
            </div>

            {/* Controles segmentados de filtro */}
            <div
              role="tablist"
              aria-label="Filtrar por plataforma"
              className="mt-6 flex flex-wrap items-center gap-1.5 rounded-lg border border-zinc-800 bg-[#0a0a0d] p-1.5"
            >
              {CATEGORY_TABS.map((tab) => {
                const isActive = selectedCategory === tab.id;
                return (
                  <button
                    key={tab.id}
                    role="tab"
                    type="button"
                    aria-selected={isActive}
                    onClick={() => setSelectedCategory(tab.id)}
                    className={`min-h-[38px] rounded-md px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                      isActive
                        ? 'bg-[#DC0A1E] text-white'
                        : 'text-zinc-400 hover:bg-zinc-900 hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Grade uniforme de 3 colunas */}
            {filteredProducts.length === 0 ? (
              <div className="mt-10 rounded-lg border border-zinc-800 bg-[#0d0d11] p-12 text-center">
                <p className="font-display text-2xl font-bold text-white uppercase">
                  Nenhum item encontrado
                </p>
                <p className="mt-2 text-sm text-zinc-400">
                  Tente limpar o filtro ou fale direto no WhatsApp para consultar estoque atualizado da loja.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory('todos');
                    setSearchQuery('');
                  }}
                  className="mt-5 inline-flex min-h-[40px] items-center justify-center rounded-md bg-[#DC0A1E] px-5 py-2 text-sm font-semibold text-white hover:bg-[#b80819] cursor-pointer"
                >
                  Mostrar Todos os Produtos
                </button>
              </div>
            ) : (
              <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {filteredProducts.map((product) => {
                  const isAdded = justAddedKey === product.id;
                  return (
                    <article
                      key={product.id}
                      id={product.category === 'acessorios' ? 'acervo' : undefined}
                      className="bg-brothers-steel group flex flex-col overflow-hidden rounded-lg border border-zinc-800 transition-transform duration-150 hover:-translate-y-0.5 hover:border-[#DC0A1E]/60"
                    >
                      <button
                        type="button"
                        onClick={() => setActiveProduct(product)}
                        className="relative aspect-[4/3] w-full overflow-hidden bg-[#060608] text-left focus-visible:outline-2 focus-visible:outline-[#DC0A1E] cursor-pointer"
                      >
                        <ResilientImage
                          src={product.image}
                          alt={product.imageAlt}
                          fallbackTitle={product.name}
                          className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060608] via-transparent to-transparent opacity-70" />
                      </button>

                      <div className="flex flex-1 flex-col justify-between p-5">
                        <div>
                          <div className="flex items-center gap-2 text-xs text-zinc-400">
                            <span>{product.categoryLabel}</span>
                            <span aria-hidden="true">·</span>
                            <span className="text-zinc-200">{product.condition}</span>
                          </div>

                          <h3 className="mt-2 text-lg font-bold tracking-tight text-white">
                            <button
                              type="button"
                              onClick={() => setActiveProduct(product)}
                              className="text-left transition-colors hover:text-[#DC0A1E] focus-visible:outline-2 focus-visible:outline-[#DC0A1E] cursor-pointer"
                            >
                              {product.name}
                            </button>
                          </h3>

                          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-zinc-400">
                            {product.description}
                          </p>
                        </div>

                        <div className="mt-5 border-t border-zinc-800/90 pt-4">
                          <div className="flex items-baseline justify-between gap-2">
                            <div>
                              <span className="block text-[11px] font-medium text-zinc-400 uppercase">
                                À vista com desconto
                              </span>
                              <span className="font-mono text-2xl font-bold text-white tabular-nums">
                                {formatBRL(product.cashPrice)}
                              </span>
                            </div>
                            <span className="font-mono text-right text-xs text-zinc-400 tabular-nums">
                              {product.installmentTotalNote}
                            </span>
                          </div>

                          <div className="mt-4 flex items-center gap-2.5">
                            <button
                              type="button"
                              onClick={() => handleAddToCart(product, false)}
                              className={`inline-flex min-h-[40px] flex-1 items-center justify-center gap-2 rounded-md px-4 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                                isAdded
                                  ? 'border border-zinc-600 bg-zinc-800 text-white'
                                  : 'bg-[#DC0A1E] text-white hover:bg-[#b80819]'
                              }`}
                            >
                              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>{isAdded ? 'Adicionado à Sacola' : 'Adicionar à Sacola'}</span>
                            </button>

                            <button
                              type="button"
                              onClick={() => setActiveProduct(product)}
                              className="inline-flex min-h-[40px] items-center justify-center rounded-md border border-zinc-700 bg-[#060608] px-3.5 py-2 text-xs font-semibold text-zinc-200 whitespace-nowrap shrink-0 transition-colors hover:border-zinc-500 hover:text-white cursor-pointer"
                            >
                              Detalhes
                            </button>
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        {/* Seção 3: Nossa Loja Física e Galeria Real */}
        <section id="loja" className="border-b border-zinc-800/80 py-14 sm:py-16">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wider text-[#DC0A1E] uppercase">
                Nossa Loja Física
              </p>
              <h2
                className="font-display text-brothers-chrome mt-1.5 text-3xl font-extrabold tracking-tight uppercase sm:text-4xl"
                style={{ textWrap: 'balance' }}
              >
                Estrutura completa para quem vive o universo gamer
              </h2>
              <p className="mt-3 text-base leading-relaxed text-zinc-300">
                {STORE_INFO.quote}
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-2">
              <figure className="bg-brothers-steel overflow-hidden rounded-lg border border-zinc-800">
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#060608]">
                  <ResilientImage
                    src={STORE_INFO.storeInteriorCounterImage}
                    alt="Balcão da Brothers Games com parede preta 3D, banner oficial e itens colecionáveis"
                    fallbackTitle="Balcão Brothers Games"
                    className="h-full w-full object-cover"
                  />
                </div>
                <figcaption className="flex items-center justify-between gap-4 px-5 py-4 text-sm text-zinc-300">
                  <span className="font-medium text-white">Balcão de Atendimento e Bancada</span>
                  <span className="text-xs text-zinc-400">Testes na hora</span>
                </figcaption>
              </figure>

              <figure className="bg-brothers-steel overflow-hidden rounded-lg border border-zinc-800">
                <div className="aspect-[4/3] w-full overflow-hidden bg-[#060608]">
                  <ResilientImage
                    src={STORE_INFO.storeInteriorShelvesImage}
                    alt="Estantes Gamer Zone com jogos de PS4, PS3, Switch, controles e action figures"
                    fallbackTitle="Gamer Zone Brothers Games"
                    className="h-full w-full object-cover"
                  />
                </div>
                <figcaption className="flex items-center justify-between gap-4 px-5 py-4 text-sm text-zinc-300">
                  <span className="font-medium text-white">Gamer Zone — Jogos e Colecionáveis</span>
                  <span className="text-xs text-zinc-400">PS5 · PS4 · PS3 · Switch</span>
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* Seção 4: Localização, Atendimento e Links Oficiais */}
        <section id="localizacao" className="py-14 sm:py-16">
          <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
            <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
              <div className="border-brothers-shield overflow-hidden rounded-lg bg-black lg:col-span-5">
                <div className="h-full w-full">
                  <ResilientImage
                    src={STORE_INFO.locationFlyerImage}
                    alt="Localização da loja Brothers Games em Baixo Guandu - ES na Rua Fritz Von Lutzow 406, Centro"
                    fallbackTitle="Baixo Guandu - ES"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>

              <div className="bg-brothers-steel flex flex-col justify-between rounded-lg border border-zinc-800 p-7 sm:p-10 lg:col-span-7">
                <div>
                  <p className="text-xs font-semibold tracking-wider text-[#DC0A1E] uppercase">
                    Visite ou Fale Conosco
                  </p>
                  <h2
                    className="font-display text-brothers-chrome mt-1.5 text-3xl font-extrabold tracking-tight uppercase sm:text-4xl"
                    style={{ textWrap: 'balance' }}
                  >
                    Estamos no Centro de Baixo Guandu - ES
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-zinc-300">
                    Venha testar consoles pessoalmente, conferir nosso acervo de jogos físicos ou falar direto com nossa equipe pelo WhatsApp para reservar o seu aparelho.
                  </p>

                  <div className="mt-8 space-y-4 border-t border-zinc-800 pt-6">
                    <div className="flex items-start gap-3.5">
                      <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#DC0A1E]" aria-hidden="true" />
                      <div>
                        <p className="text-sm font-semibold text-white">{STORE_INFO.addressLine}</p>
                        <p className="text-sm text-zinc-400">{STORE_INFO.cityState}</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5">
                      <MessageCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#DC0A1E]" aria-hidden="true" />
                      <div>
                        <p className="text-sm font-semibold text-white">
                          WhatsApp: <span className="font-mono">{STORE_INFO.phoneDisplay}</span>
                        </p>
                        <p className="text-sm text-zinc-400">
                          Orçamentos, avaliações, reservas e disponibilidade em tempo real
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5">
                      <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#DC0A1E]" aria-hidden="true" />
                      <div>
                        <p className="text-sm font-semibold text-white">
                          Instagram: {STORE_INFO.instagramHandle}
                        </p>
                        <p className="text-sm text-zinc-400">
                          Novidades diárias de consoles seminovos, lacrados e promoções
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <a
                    href={STORE_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#DC0A1E] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#b80819]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Chamar no WhatsApp</span>
                  </a>

                  <a
                    href={STORE_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-zinc-700 bg-[#060608] px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-zinc-500 hover:bg-zinc-900"
                  >
                    <MapPin className="h-4 w-4 text-[#DC0A1E]" aria-hidden="true" />
                    <span>Abrir no Google Maps</span>
                  </a>

                  <a
                    href={STORE_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-zinc-800 bg-[#060608] px-5 py-3 text-sm font-medium text-zinc-200 transition-colors hover:border-zinc-600 hover:text-white"
                  >
                    <Instagram className="h-4 w-4 text-[#DC0A1E]" aria-hidden="true" />
                    <span>Seguir no Instagram</span>
                  </a>

                  <a
                    href={STORE_INFO.linktreeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-zinc-800 bg-[#060608] px-5 py-3 text-sm font-medium text-zinc-200 transition-colors hover:border-zinc-600 hover:text-white"
                  >
                    <ExternalLink className="h-4 w-4 text-[#DC0A1E]" aria-hidden="true" />
                    <span>Central de Links Oficiais</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-zinc-800/90 bg-[#050507] py-10">
        <div className="mx-auto flex max-w-[1280px] flex-col items-start justify-between gap-6 px-5 sm:flex-row sm:items-center sm:px-8">
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 shrink-0 overflow-hidden rounded border border-[#DC0A1E]/50 bg-black">
              <ResilientImage
                src={STORE_INFO.logoImage}
                alt="Emblema Brothers Games"
                className="h-full w-full object-contain"
              />
            </div>
            <div>
              <p className="font-display text-lg font-extrabold tracking-tight text-white uppercase">
                BROTHERS <span className="text-[#DC0A1E]">GAMES</span>
              </p>
              <p className="text-xs text-zinc-400">
                {STORE_INFO.addressLine} · {STORE_INFO.cityState}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs text-zinc-400">
            <a href="#catalogo" className="hover:text-white">
              Catálogo
            </a>
            <a href="#loja" className="hover:text-white">
              Nossa Loja
            </a>
            <a
              href={STORE_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white"
            >
              Instagram
            </a>
            <a
              href={STORE_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white"
            >
              Google Maps
            </a>
            <span className="text-zinc-500">
              © {new Date().getFullYear()} Brothers Games
            </span>
          </div>
        </div>
      </footer>

      <ProductModal
        key={activeProduct?.id ?? 'closed'}
        product={activeProduct}
        onClose={() => setActiveProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        isOpen={isCartOpen}
        items={cartItems}
        onClose={() => setIsCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />
    </div>
  );
}
