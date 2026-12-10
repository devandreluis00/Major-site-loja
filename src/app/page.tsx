"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Flame, Heart, History, Sparkles, Tag } from "lucide-react";
import { Header } from "@/app/components/layout/Header";
import { Footer } from "@/app/components/layout/Footer";
import { HeroCarousel } from "@/app/components/ui/HeroCarousel";
import { AdBanner } from "@/app/components/ui/AdBanner";
import { ProductCard } from "@/app/components/products/ProductCard";
import { formatPrice } from "@/lib/catalog";
import { useStore } from "@/context/StoreContext";

const SECTION_BTN_CLASS =
  "inline-flex items-center gap-1.5 rounded-full border border-[#ffbc11]/45 bg-[#076461] px-4 py-1.5 text-xs font-bold text-[#ffbc11] shadow-sm transition hover:bg-[#ffbc11] hover:text-[#002c2b]";

export default function Home() {
  const [query, setQuery] = useState("");
  const [recentIds, setRecentIds] = useState<string[]>([]);
  const { products, categories, gameCurrencies, homeConfig } = useStore();

  useEffect(() => {
    try {
      const raw = localStorage.getItem("mejor_recently_viewed");
      if (raw) setRecentIds(JSON.parse(raw));
    } catch {
      // Ignore
    }
  }, []);

  const recentlyViewed = useMemo(
    () =>
      recentIds
        .map((id) => products.find((p) => p.id === id))
        .filter((p): p is NonNullable<typeof p> => Boolean(p))
        .slice(0, 4),
    [recentIds, products]
  );

  // "Escolhas para você": recommends related games + currency packs based on viewed categories/products
  const forYouItems = useMemo(() => {
    const viewedCategories = new Set(recentlyViewed.map((p) => p.category));
    const viewedIds = new Set(recentlyViewed.map((p) => p.id));

    const relatedGames = products.filter(
      (p) => !viewedIds.has(p.id) && viewedCategories.has(p.category)
    );
    const fallbackGames = products.filter((p) => !viewedIds.has(p.id));
    const currencyHighlight = gameCurrencies[0]?.packs[0];

    const list = [...relatedGames, ...fallbackGames].slice(0, 3);
    if (currencyHighlight) list.push(currencyHighlight);
    return list.slice(0, 4);
  }, [products, recentlyViewed, gameCurrencies]);

  const dealsProducts = useMemo(
    () =>
      products
        .filter((p) => p.originalPrice && p.originalPrice > p.price)
        .slice(0, 4),
    [products]
  );

  const topPicks = useMemo(
    () => products.filter((p) => p.rating >= 5).slice(0, 4),
    [products]
  );

  const featuredProducts = useMemo(() => {
    const featured = products.filter((p) => p.featured);
    return featured.length > 0 ? featured : products.slice(0, 4);
  }, [products]);

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return products;
    return products.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
    );
  }, [products, query]);

  return (
    <main className="flex min-h-screen w-full flex-col overflow-x-clip bg-[#002c2b] text-white">
      <Header searchQuery={query} onSearchChange={setQuery} />

      {/* Larger Amazon-style Sub-Navigation Bar above Hero Carousel */}
      <nav
        aria-label="Navegação rápida de produtos"
        className="w-full border-b border-white/15 bg-[#055a56] text-sm font-semibold text-white/95 shadow-sm"
      >
        <div className="mx-auto flex max-w-[1920px] items-center gap-1.5 overflow-x-auto px-3 py-3 sm:gap-2.5 xl:px-10">
          <Link
            href="/produtos"
            className="shrink-0 rounded-md bg-[#002c2b]/60 px-3.5 py-2 font-bold text-[#ffbc11] transition hover:bg-[#ffbc11] hover:text-[#002c2b]"
          >
            Todos os Produtos
          </Link>
          <Link
            href="/para-voce"
            className="flex shrink-0 items-center gap-1.5 rounded-md px-3 py-2 transition hover:bg-[#002c2b]/50 hover:text-[#ffbc11]"
          >
            <Heart size={15} className="text-[#ffbc11]" /> {homeConfig.forYouTitle}
          </Link>
          <Link
            href="/ofertas"
            className="flex shrink-0 items-center gap-1.5 rounded-md px-3 py-2 transition hover:bg-[#002c2b]/50 hover:text-[#ffbc11]"
          >
            <Tag size={15} className="text-[#ffbc11]" /> {homeConfig.dealsTitle}
          </Link>
          <Link
            href="/principais"
            className="flex shrink-0 items-center gap-1.5 rounded-md px-3 py-2 transition hover:bg-[#002c2b]/50 hover:text-[#ffbc11]"
          >
            <Flame size={15} className="text-[#ffbc11]" />{" "}
            {homeConfig.topPicksTitle}
          </Link>
          <Link
            href="/moedas"
            className="shrink-0 rounded-md px-3 py-2 transition hover:bg-[#002c2b]/50 hover:text-[#ffbc11]"
          >
            Moedas & Gift Cards
          </Link>
          {categories.map((cat) => (
            <Link
              key={cat}
              href={`/produtos?categoria=${encodeURIComponent(cat)}`}
              className="shrink-0 rounded-md px-3 py-2 transition hover:bg-[#002c2b]/50 hover:text-[#ffbc11]"
            >
              {cat}
            </Link>
          ))}
          <Link
            href="/suporte"
            className="shrink-0 rounded-md px-3 py-2 transition hover:bg-[#002c2b]/50 hover:text-[#ffbc11]"
          >
            Suporte
          </Link>
        </div>
      </nav>

      {!query.trim() && <HeroCarousel items={featuredProducts} />}

      <section className="mx-auto w-full max-w-[1920px] flex-1 px-4 py-8 xl:px-16">
        {query.trim() ? (
          <div className="mb-10">
            <div className="mb-5 flex items-center justify-between">
              <h2 className="text-2xl font-bold">
                Resultados para &ldquo;{query}&rdquo; ({filteredProducts.length})
              </h2>
              <button
                type="button"
                onClick={() => setQuery("")}
                className={SECTION_BTN_CLASS}
              >
                Limpar busca
              </button>
            </div>
            {filteredProducts.length === 0 ? (
              <div className="rounded-lg bg-[#076461] p-10 text-center text-white/80">
                Nenhum jogo encontrado para sua busca.
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        ) : (
          <>
            {/* Continue comprando (Vistos recentemente) */}
            {recentlyViewed.length > 0 && (
              <div className="mb-10">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                  <h2 className="flex items-center gap-2 text-xl font-extrabold sm:text-2xl">
                    <History size={22} className="text-[#ffbc11]" />
                    {homeConfig.recentTitle}
                  </h2>
                  <Link href="/produtos" className={SECTION_BTN_CLASS}>
                    Ver catálogo <ArrowRight size={13} />
                  </Link>
                </div>
                <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                  {recentlyViewed.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              </div>
            )}

            {/* Escolhas para você (jogos relacionados + moedas) */}
            {forYouItems.length > 0 && (
              <div id="escolhas-para-voce" className="mb-10 scroll-mt-24">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                  <h2 className="flex items-center gap-2 text-xl font-extrabold sm:text-2xl">
                    <Heart size={22} className="text-[#ffbc11]" />
                    {homeConfig.forYouTitle}
                  </h2>
                  <Link href="/para-voce" className={SECTION_BTN_CLASS}>
                    Explorar recomendações <ArrowRight size={13} />
                  </Link>
                </div>
                <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                  {forYouItems.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              </div>
            )}

            {/* Ofertas com Desconto */}
            {dealsProducts.length > 0 && (
              <div id="ofertas" className="mb-10 scroll-mt-24">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                  <h2 className="flex items-center gap-2 text-xl font-extrabold sm:text-2xl">
                    <Tag size={22} className="text-[#ffbc11]" />
                    {homeConfig.dealsTitle}
                  </h2>
                  <Link href="/ofertas" className={SECTION_BTN_CLASS}>
                    Ver todas as ofertas <ArrowRight size={13} />
                  </Link>
                </div>
                <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                  {dealsProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              </div>
            )}

            {/* Principais Escolhas */}
            {topPicks.length > 0 && (
              <div id="mais-vendidos" className="mb-10 scroll-mt-24">
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                  <h2 className="flex items-center gap-2 text-xl font-extrabold sm:text-2xl">
                    <Sparkles size={22} className="text-[#ffbc11]" />
                    {homeConfig.topPicksTitle}
                  </h2>
                  <Link href="/principais" className={SECTION_BTN_CLASS}>
                    Explorar tudo <ArrowRight size={13} />
                  </Link>
                </div>
                <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                  {topPicks.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              </div>
            )}

            {categories.map((category) => {
              const items = products.filter((p) => p.category === category);
              if (items.length === 0) return null;
              return (
                <div key={category} className="mb-10">
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                    <h2 className="text-xl font-extrabold sm:text-2xl">
                      {category}
                    </h2>
                    <Link
                      href={`/produtos?categoria=${encodeURIComponent(category)}`}
                      className={SECTION_BTN_CLASS}
                    >
                      Ver todos <ArrowRight size={13} />
                    </Link>
                  </div>
                  <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                    {items.slice(0, 4).map((product) => (
                      <ProductCard key={product.id} product={product} />
                    ))}
                  </div>
                </div>
              );
            })}
          </>
        )}

        <AdBanner />

        <section className="mb-8">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-xl font-extrabold sm:text-2xl">
              {homeConfig.currenciesTitle}
            </h2>
            <Link href="/moedas" className={SECTION_BTN_CLASS}>
              Ver moedas <ArrowRight size={13} />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {gameCurrencies.map((item) => {
              const styles: Record<
                string,
                { gradient: string; badgeBg: string; symbol: string }
              > = {
                fortnite: {
                  gradient: "from-[#1e3a8a] via-[#1d4ed8] to-[#0284c7]",
                  badgeBg: "bg-[#38bdf8] text-[#002c2b]",
                  symbol: "V",
                },
                roblox: {
                  gradient: "from-[#18181b] via-[#27272a] to-[#52525b]",
                  badgeBg: "bg-white text-[#18181b]",
                  symbol: "R$",
                },
                valorant: {
                  gradient: "from-[#7f1d1d] via-[#dc2626] to-[#f43f5e]",
                  badgeBg: "bg-white text-[#dc2626]",
                  symbol: "VP",
                },
                lol: {
                  gradient: "from-[#064e3b] via-[#0f766e] to-[#ca8a04]",
                  badgeBg: "bg-[#ffbc11] text-[#002c2b]",
                  symbol: "RP",
                },
                "free-fire": {
                  gradient: "from-[#7c2d12] via-[#ea580c] to-[#f59e0b]",
                  badgeBg: "bg-[#fef08a] text-[#7c2d12]",
                  symbol: "💎",
                },
                overwatch: {
                  gradient: "from-[#9a3412] via-[#f97316] to-[#facc15]",
                  badgeBg: "bg-white text-[#ea580c]",
                  symbol: "OW",
                },
              };
              const st = styles[item.slug] ?? {
                gradient: "from-[#076461] to-[#0a837f]",
                badgeBg: "bg-[#ffbc11] text-[#002c2b]",
                symbol: "★",
              };
              const minPrice =
                item.packs.length > 0
                  ? Math.min(...item.packs.map((p) => p.price))
                  : null;

              return (
                <Link
                  key={item.slug}
                  href={`/moedas/${item.slug}`}
                  className="group relative flex flex-col justify-between overflow-hidden rounded-xl border border-white/15 bg-[#076461] shadow-lg transition duration-300 hover:-translate-y-1 hover:border-[#ffbc11] hover:shadow-2xl"
                >
                  <div
                    className={`relative h-24 w-full bg-gradient-to-br ${st.gradient} p-3`}
                  >
                    <img
                      src={item.banner}
                      alt={item.gameName}
                      className="absolute inset-0 h-full w-full object-cover opacity-85 transition duration-300 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#002c2b]/85 via-black/20 to-transparent" />
                    <div className="relative flex items-start justify-between">
                      <span
                        className={`grid size-9 place-items-center rounded-lg text-xs font-black shadow-md ${st.badgeBg}`}
                      >
                        {st.symbol}
                      </span>
                      <span className="rounded-full bg-black/40 px-2 py-0.5 text-[10px] font-bold text-white/90 backdrop-blur-sm">
                        {item.packs.length} pacotes
                      </span>
                    </div>
                  </div>

                  <div className="bg-[#002c2b]/90 p-3">
                    <p className="truncate text-sm font-extrabold text-white group-hover:text-[#ffbc11]">
                      {item.gameName}
                    </p>
                    <p className="truncate text-xs font-semibold text-[#ffbc11]/90">
                      {item.currencyName}
                    </p>
                    {minPrice !== null && (
                      <p className="mt-1.5 text-[11px] text-white/70">
                        A partir de{" "}
                        <strong className="text-white">
                          {formatPrice(minPrice)}
                        </strong>
                      </p>
                    )}
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      </section>

      <Footer />
    </main>
  );
}
