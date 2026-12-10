"use client";

import { Suspense, use } from "react";
import Link from "next/link";
import { ArrowLeft, ShoppingCart } from "lucide-react";
import { Header } from "@/app/components/layout/Header";
import { Footer } from "@/app/components/layout/Footer";
import { formatPrice } from "@/lib/catalog";
import { useStore } from "@/context/StoreContext";

function CurrencyContent({ params }: { params: Promise<{ game: string }> }) {
  const { game } = use(params);
  const { addToCart, gameCurrencies } = useStore();

  const currency = gameCurrencies.find((c) => c.slug === game);

  if (!currency) {
    return (
      <main className="flex min-h-screen flex-col bg-[#071615] text-white">
        <Header />
        <section className="mx-auto flex max-w-xl flex-1 flex-col items-center justify-center px-4 py-20 text-center">
          <h1 className="text-3xl font-bold">Jogo não encontrado</h1>
          <Link
            href="/"
            className="mt-6 rounded-md bg-[#eab308] px-6 py-3 font-bold text-[#071615]"
          >
            Voltar ao início
          </Link>
        </section>
        <Footer />
      </main>
    );
  }

  return (
    <main className="flex min-h-screen flex-col bg-[#071615] text-white">
      <Header />

      <section className="mx-auto w-full max-w-[1440px] flex-1 px-4 py-8">
        <div className="mb-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-md bg-[#0f2927] px-4 py-2 text-sm font-bold text-white transition hover:bg-[#eab308] hover:text-[#071615]"
          >
            <ArrowLeft size={16} /> Voltar para a página inicial
          </Link>
        </div>

        {/* Game currency switcher */}
        <div className="mb-6 flex flex-wrap gap-2">
          {gameCurrencies.map((item) => (
            <Link
              key={item.slug}
              href={`/moedas/${item.slug}`}
              className={`rounded-md px-3.5 py-2 text-xs font-bold transition ${
                item.slug === currency.slug
                  ? "bg-[#eab308] text-[#071615]"
                  : "bg-[#0f2927] text-white hover:bg-[#0d3b37]"
              }`}
            >
              {item.gameName} ({item.currencyName})
            </Link>
          ))}
        </div>

        <div className="relative mb-8 h-[220px] overflow-hidden rounded-xl md:h-[340px]">
          <img
            src={currency.banner}
            alt={currency.gameName}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-[#071615] via-[#071615]/40 to-transparent p-6 md:p-10">
            <span className="w-fit rounded-full bg-[#eab308] px-3 py-1 text-xs font-extrabold uppercase text-[#071615]">
              Entrega Imediata
            </span>
            <h1 className="mt-2 text-3xl font-extrabold md:text-5xl">
              {currency.currencyName} — {currency.gameName}
            </h1>
            <p className="mt-1 max-w-xl text-sm text-white/85">
              Escolha seu pacote de {currency.currencyName} e receba o código digital na hora.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {currency.packs.map((pack) => (
            <article
              key={pack.id}
              className="group overflow-hidden rounded-lg bg-[#0f2927] shadow-lg transition hover:-translate-y-1"
            >
              <img
                src={pack.image}
                alt={pack.name}
                className="h-48 w-full object-cover transition duration-300 group-hover:scale-105"
              />
              <div className="p-5 text-center">
                <h2 className="text-xl font-bold">{pack.name}</h2>
                <p className="mt-2 text-3xl font-extrabold text-[#eab308]">
                  {formatPrice(pack.price)}
                </p>
                <button
                  type="button"
                  onClick={() => addToCart(pack)}
                  className="mt-5 flex h-12 w-full items-center justify-center gap-2 rounded-md bg-[#071615] font-bold transition hover:bg-[#eab308] hover:text-[#071615]"
                >
                  <ShoppingCart size={18} />
                  Adicionar ao carrinho
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}

export default function GameCurrencyPage({
  params,
}: {
  params: Promise<{ game: string }>;
}) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#071615]" />}>
      <CurrencyContent params={params} />
    </Suspense>
  );
}
