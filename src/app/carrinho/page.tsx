"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { Header } from "@/app/components/layout/Header";
import { Footer } from "@/app/components/layout/Footer";
import { formatPrice } from "@/lib/catalog";
import { useStore } from "@/context/StoreContext";

export default function CartPage() {
  const { cart, cartTotal, orders, removeFromCart, updateQuantity, checkout } =
    useStore();
  const [completedOrderId, setCompletedOrderId] = useState<string | null>(null);

  const handleCheckout = () => {
    const ok = checkout();
    if (ok) {
      setCompletedOrderId(orders[0]?.id ?? "CONFIRMADO");
    }
  };

  return (
    <main className="flex min-h-screen flex-col bg-[#002c2b] text-white">
      <Header />

      <section className="mx-auto w-full max-w-[1400px] flex-1 px-4 py-10">
        <h1 className="mb-8 text-3xl font-extrabold sm:text-4xl">
          Meu carrinho
        </h1>

        {completedOrderId && cart.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-xl bg-[#076461] px-6 py-16 text-center shadow-xl">
            <CheckCircle2 size={56} className="text-[#4ade80]" />
            <h2 className="mt-4 text-2xl font-extrabold">
              Pedido realizado com sucesso!
            </h2>
            <p className="mt-2 max-w-md text-sm text-white/80">
              Obrigado pela sua compra na MEJOR. Seus códigos digitais já estão
              disponíveis no histórico de pedidos.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link
                href="/pedidos"
                className="rounded-md bg-[#ffbc11] px-6 py-3 font-bold text-[#002c2b] transition hover:brightness-110"
              >
                Ver meus pedidos
              </Link>
              <Link
                href="/"
                className="rounded-md bg-[#002c2b] px-6 py-3 font-bold text-white transition hover:bg-[#0a837f]"
              >
                Voltar à loja
              </Link>
            </div>
          </div>
        ) : cart.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-xl bg-[#076461] px-6 py-16 text-center">
            <ShoppingBag size={52} className="text-[#ffbc11]" />
            <h2 className="mt-4 text-2xl font-bold">Seu carrinho está vazio</h2>
            <p className="mt-2 text-white/75">
              Explore nosso catálogo de jogos e moedas para começar.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link
                href="/produtos"
                className="rounded-md bg-[#ffbc11] px-6 py-3 font-bold text-[#002c2b] transition hover:brightness-110"
              >
                Ver jogos
              </Link>
              <Link
                href="/"
                className="rounded-md bg-[#002c2b] px-6 py-3 font-bold text-white transition hover:bg-[#0a837f]"
              >
                Voltar para o início
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid gap-8 lg:grid-cols-[1fr_380px]">
            <div className="space-y-4">
              {cart.map(({ product, quantity }) => (
                <article
                  key={product.id}
                  className="flex flex-col gap-4 rounded-lg bg-[#076461] p-4 shadow sm:flex-row sm:items-center"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-24 w-full rounded object-cover sm:w-36"
                  />
                  <div className="flex-1">
                    <Link
                      href={
                        product.category === "Moedas"
                          ? "/moedas/fortnite"
                          : `/produtos/${product.slug}`
                      }
                      className="text-xl font-bold hover:text-[#ffbc11]"
                    >
                      {product.name}
                    </Link>
                    <p className="text-xs text-white/70">{product.platform}</p>
                    <p className="mt-2 text-lg font-extrabold text-[#ffbc11]">
                      {formatPrice(product.price * quantity)}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-4 sm:justify-end">
                    <div className="flex items-center rounded-md bg-[#002c2b]">
                      <button
                        type="button"
                        onClick={() => updateQuantity(product.id, quantity - 1)}
                        aria-label="Diminuir quantidade"
                        className="grid size-9 place-items-center transition hover:text-[#ffbc11]"
                      >
                        <Minus size={16} />
                      </button>
                      <span className="w-8 text-center text-sm font-bold">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(product.id, quantity + 1)}
                        aria-label="Aumentar quantidade"
                        className="grid size-9 place-items-center transition hover:text-[#ffbc11]"
                      >
                        <Plus size={16} />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeFromCart(product.id)}
                      aria-label={`Remover ${product.name}`}
                      className="grid size-9 place-items-center rounded-md bg-[#002c2b]/60 text-white/80 transition hover:bg-red-600 hover:text-white"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </article>
              ))}
            </div>

            <aside className="h-fit rounded-lg bg-[#076461] p-6 shadow-xl">
              <h2 className="text-2xl font-bold">Resumo do pedido</h2>
              <div className="mt-6 space-y-3 border-b border-white/15 pb-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-white/75">Subtotal</span>
                  <span>{formatPrice(cartTotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/75">Entrega digital</span>
                  <span className="font-semibold text-[#4ade80]">Grátis</span>
                </div>
              </div>
              <div className="mt-4 flex items-center justify-between text-xl font-extrabold">
                <span>Total</span>
                <span className="text-[#ffbc11]">{formatPrice(cartTotal)}</span>
              </div>
              <button
                type="button"
                onClick={handleCheckout}
                className="mt-6 h-14 w-full rounded-md bg-[#ffbc11] text-base font-extrabold text-[#002c2b] transition hover:brightness-110"
              >
                Finalizar compra
              </button>
              <Link
                href="/produtos"
                className="mt-3 block text-center text-sm text-white/80 hover:text-[#ffbc11]"
              >
                Continuar comprando
              </Link>
            </aside>
          </div>
        )}
      </section>

      <Footer />
    </main>
  );
}
