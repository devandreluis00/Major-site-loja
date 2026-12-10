"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Coins, Package, Search, Sparkles, X } from "lucide-react";
import { Header } from "@/app/components/layout/Header";
import { Footer } from "@/app/components/layout/Footer";
import { useStore } from "@/context/StoreContext";
import { formatPrice } from "@/lib/catalog";

const BADGE_STYLES: Record<string, { bg: string; symbol: string }> = {
  fortnite: { bg: "bg-[#1d4ed8]", symbol: "V" },
  roblox: { bg: "bg-[#18181b]", symbol: "R$" },
  valorant: { bg: "bg-[#dc2626]", symbol: "VP" },
  lol: { bg: "bg-[#0f766e]", symbol: "RP" },
  "free-fire": { bg: "bg-[#ea580c]", symbol: "💎" },
  overwatch: { bg: "bg-[#f97316]", symbol: "OW" },
};

export default function MoedasHubPage() {
  const { gameCurrencies } = useStore();
  const [query, setQuery] = useState("");

  const filteredCurrencies = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return gameCurrencies;
    return gameCurrencies.filter(
      (item) =>
        item.gameName.toLowerCase().includes(q) ||
        item.currencyName.toLowerCase().includes(q) ||
        item.slug.toLowerCase().includes(q)
    );
  }, [gameCurrencies, query]);

  const totalPacks = useMemo(
    () => gameCurrencies.reduce((acc, item) => acc + item.packs.length, 0),
    [gameCurrencies]
  );

  return (
    <main className="flex min-h-screen w-full flex-col overflow-x-clip bg-[#071615] text-white">
      <Header searchQuery={query} onSearchChange={setQuery} />

      <section className="mx-auto w-full max-w-[1440px] flex-1 px-4 py-8 xl:px-10">
        <div className="mb-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-md bg-[#0f2927] px-4 py-2 text-sm font-bold text-white transition hover:bg-[#eab308] hover:text-[#071615]"
          >
            <ArrowLeft size={16} /> Voltar para a página inicial
          </Link>
        </div>

        {/* Hero Banner */}
        <div className="relative mb-8 overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-[#0f2927] via-[#054e4b] to-[#071615] p-6 shadow-xl md:p-10">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#eab308] px-3 py-1 text-xs font-extrabold uppercase tracking-wide text-[#071615]">
                <Sparkles size={13} />
                Entrega Digital Imediata
              </span>
              <h1 className="mt-3 text-3xl font-extrabold tracking-tight md:text-5xl">
                Moedas &amp; Gift Cards
              </h1>
              <p className="mt-2 text-sm text-white/80 md:text-base">
                Recarregue seus jogos favoritos com segurança e receba o código na hora.
                Explore {gameCurrencies.length}{" "}
                {gameCurrencies.length === 1 ? "jogo" : "jogos"} e {totalPacks}{" "}
                {totalPacks === 1 ? "pacote disponível" : "pacotes disponíveis"}.
              </p>
            </div>

            {/* Search / Filter input */}
            <div className="w-full max-w-md">
              <div className="flex h-12 items-center rounded-lg bg-[#071615]/90 px-4 ring-1 ring-white/15 focus-within:ring-2 focus-within:ring-[#eab308]">
                <Search size={18} className="shrink-0 text-[#eab308]" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Filtrar por jogo ou moeda (ex: Fortnite, VP, Robux)..."
                  className="ml-3 w-full bg-transparent text-sm text-white outline-none placeholder:text-white/90"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    aria-label="Limpar filtro"
                    className="ml-2 rounded p-1 text-white/80 transition hover:bg-white/10 hover:text-white"
                  >
                    <X size={16} />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Results header */}
        <div className="mb-5 flex items-center justify-between">
          <p className="text-sm text-white/90">
            Exibindo{" "}
            <span className="font-bold text-[#eab308]">
              {filteredCurrencies.length}
            </span>{" "}
            de {gameCurrencies.length}{" "}
            {gameCurrencies.length === 1 ? "moeda" : "moedas"}
          </p>
          {query.trim() && (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="text-sm font-semibold text-[#eab308] hover:underline"
            >
              Limpar filtro
            </button>
          )}
        </div>

        {/* Currencies Grid */}
        {filteredCurrencies.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-xl border border-white/10 bg-[#0f2927]/50 px-6 py-16 text-center">
            <Coins size={40} className="mb-3 text-[#eab308]/80" />
            <h2 className="text-lg font-bold">Nenhuma moeda encontrada</h2>
            <p className="mt-1 text-sm text-white/85">
              Não encontramos resultados para &ldquo;{query}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => setQuery("")}
              className="mt-5 rounded-md bg-[#eab308] px-5 py-2.5 text-sm font-bold text-[#071615] transition hover:brightness-110"
            >
              Ver todas as moedas
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredCurrencies.map((item) => {
              const badge = BADGE_STYLES[item.slug] ?? {
                bg: "bg-[#071615]",
                symbol: "★",
              };
              const packCount = item.packs.length;
              const minPrice =
                packCount > 0
                  ? Math.min(...item.packs.map((p) => p.price))
                  : null;

              return (
                <article
                  key={item.slug}
                  className="group flex flex-col overflow-hidden rounded-xl border border-white/10 bg-[#0f2927] shadow-lg transition hover:-translate-y-1 hover:border-[#eab308]/50"
                >
                  {/* Card Banner */}
                  <div className="relative h-40 w-full overflow-hidden bg-[#071615]">
                    {item.banner ? (
                      <img
                        src={item.banner}
                        alt={item.gameName}
                        className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#0d3b37] to-[#071615]">
                        <Coins size={44} className="text-[#eab308]/40" />
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0f2927] via-[#0f2927]/25 to-transparent" />

                    {/* Game Badge */}
                    <span
                      className={`absolute left-4 top-4 grid size-11 place-items-center rounded-lg text-sm font-black text-white shadow-lg ring-2 ring-white/20 ${badge.bg}`}
                    >
                      {badge.symbol}
                    </span>

                    {/* Pack Count Pill */}
                    <span className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-[#071615]/85 px-3 py-1 text-xs font-bold text-[#eab308] backdrop-blur-sm">
                      <Package size={13} />
                      {packCount} {packCount === 1 ? "pacote" : "pacotes"}
                    </span>
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <h2 className="text-xl font-extrabold text-white group-hover:text-[#eab308]">
                        {item.gameName}
                      </h2>
                      <p className="mt-0.5 text-sm font-semibold text-[#eab308]/90">
                        {item.currencyName}
                      </p>
                      {minPrice !== null && (
                        <p className="mt-3 text-xs text-white/90">
                          A partir de{" "}
                          <span className="text-base font-extrabold text-white">
                            {formatPrice(minPrice)}
                          </span>
                        </p>
                      )}
                    </div>

                    <Link
                      href={`/moedas/${item.slug}`}
                      className="mt-5 flex h-11 w-full items-center justify-center gap-2 rounded-md bg-[#071615] text-sm font-bold text-white transition hover:bg-[#eab308] hover:text-[#071615]"
                    >
                      Ver pacotes
                      <ArrowRight size={16} />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      <Footer />
    </main>
  );
}
