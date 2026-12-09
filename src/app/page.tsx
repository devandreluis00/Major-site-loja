"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Header } from "@/app/components/layout/Header";
import { Footer } from "@/app/components/layout/Footer";
import { HeroCarousel } from "@/app/components/ui/HeroCarousel";
import { ProductCard } from "@/app/components/products/ProductCard";
import { useStore } from "@/context/StoreContext";

export default function Home() {
  const [query, setQuery] = useState("");
  const { products, categories, gameCurrencies } = useStore();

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
    <main className="flex min-h-screen flex-col bg-[#002c2b] text-white">
      <Header searchQuery={query} onSearchChange={setQuery} />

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
                className="text-sm font-semibold text-[#ffbc11] hover:underline"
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
          categories.map((category) => {
            const items = products.filter((p) => p.category === category);
            if (items.length === 0) return null;
            return (
              <div key={category} className="mb-10">
                <div className="mb-4 flex items-center justify-between">
                  <h2 className="text-2xl font-bold">{"> " + category}</h2>
                  <Link
                    href={`/produtos?categoria=${encodeURIComponent(category)}`}
                    className="text-sm font-semibold text-[#ffbc11] hover:underline"
                  >
                    Ver todos
                  </Link>
                </div>
                <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                  {items.slice(0, 4).map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>
              </div>
            );
          })
        )}

        <section className="mb-8">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-2xl font-bold">{"> Moedas de jogos online"}</h2>
            <Link
              href="/moedas/fortnite"
              className="text-sm font-semibold text-[#ffbc11] hover:underline"
            >
              Ver moedas
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {gameCurrencies.map((item) => {
              const badgeStyles: Record<string, { bg: string; symbol: string }> = {
                fortnite: { bg: "bg-[#1d4ed8]", symbol: "V" },
                roblox: { bg: "bg-[#18181b]", symbol: "R$" },
                valorant: { bg: "bg-[#dc2626]", symbol: "VP" },
                lol: { bg: "bg-[#0f766e]", symbol: "RP" },
                "free-fire": { bg: "bg-[#ea580c]", symbol: "💎" },
                minecraft: { bg: "bg-[#15803d]", symbol: "MC" },
              };
              const badge = badgeStyles[item.slug] ?? {
                bg: "bg-[#002c2b]",
                symbol: "★",
              };

              return (
                <Link
                  key={item.slug}
                  href={`/moedas/${item.slug}`}
                  className="group flex h-14 items-center gap-2.5 rounded-md bg-[#076461] px-3 transition hover:-translate-y-0.5 hover:bg-[#0a837f]"
                >
                  <span
                    className={`grid size-8 shrink-0 place-items-center rounded-md text-xs font-black text-white shadow ${badge.bg}`}
                  >
                    {badge.symbol}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-xs font-bold text-white group-hover:text-[#ffbc11]">
                      {item.gameName}
                    </p>
                    <p className="truncate text-[11px] text-[#ffbc11]/90">
                      {item.currencyName}
                    </p>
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
