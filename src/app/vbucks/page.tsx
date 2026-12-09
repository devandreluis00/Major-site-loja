"use client";

import { ShoppingCart } from "lucide-react";
import { Header } from "@/app/components/layout/Header";
import { Footer } from "@/app/components/layout/Footer";
import { formatPrice, VBUCKS_PACKS } from "@/lib/catalog";
import { useStore } from "@/context/StoreContext";

export default function VbucksPage() {
  const { addToCart } = useStore();

  return (
    <main className="flex min-h-screen flex-col bg-[#002c2b] text-white">
      <Header />

      <section className="mx-auto w-full max-w-[1440px] flex-1 px-4 py-8">
        <div className="relative mb-8 h-[260px] overflow-hidden rounded-xl md:h-[420px]">
          <img
            src="/fortnite/49b1c.png"
            alt="Fortnite V-Bucks"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-[#002c2b] via-[#002c2b]/30 to-transparent p-6 md:p-10">
            <span className="w-fit rounded-full bg-[#ffbc11] px-3 py-1 text-xs font-extrabold uppercase text-[#002c2b]">
              Entrega Imediata
            </span>
            <h1 className="mt-2 text-3xl font-extrabold md:text-5xl">
              Pacotes de V-Bucks Fortnite
            </h1>
            <p className="mt-1 max-w-xl text-sm text-white/85 md:text-base">
              Escolha seu pacote de V-Bucks e receba o código digital na hora.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {VBUCKS_PACKS.map((pack) => (
            <article
              key={pack.id}
              className="group overflow-hidden rounded-lg bg-[#076461] shadow-lg transition hover:-translate-y-1"
            >
              <img
                src={pack.image}
                alt={pack.name}
                className="h-52 w-full object-cover transition duration-300 group-hover:scale-105"
              />
              <div className="p-5 text-center">
                <h2 className="text-xl font-bold">{pack.name}</h2>
                <p className="mt-2 text-3xl font-extrabold text-[#ffbc11]">
                  {formatPrice(pack.price)}
                </p>
                <button
                  type="button"
                  onClick={() => addToCart(pack)}
                  className="mt-5 flex h-12 w-full items-center justify-center gap-2 rounded-md bg-[#002c2b] font-bold transition hover:bg-[#ffbc11] hover:text-[#002c2b]"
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
