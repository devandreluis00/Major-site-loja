"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  Copy,
  KeyRound,
  Package,
  ShoppingBag,
} from "lucide-react";
import toast from "react-hot-toast";
import { Header } from "@/app/components/layout/Header";
import { Footer } from "@/app/components/layout/Footer";
import { formatPrice } from "@/lib/catalog";
import { useStore } from "@/context/StoreContext";

function generateKey(orderId: string, index: number) {
  const clean = orderId.replace(/[^A-Z0-9]/g, "").padEnd(6, "X");
  return `MEJOR-${clean.slice(0, 4)}-${(1000 + index * 371) % 9999}-${clean.slice(-4)}`;
}

export default function OrdersPage() {
  const { orders } = useStore();
  const [selectedId, setSelectedId] = useState<string | null>(
    orders[0]?.id ?? null
  );

  const selectedOrder =
    orders.find((o) => o.id === selectedId) ?? orders[0] ?? null;

  const handleCopyKey = (key: string) => {
    navigator.clipboard?.writeText(key);
    toast.success("Código copiado!");
  };

  return (
    <main className="flex min-h-screen flex-col bg-[#071615] text-white">
      <Header />

      <section className="mx-auto w-full max-w-[1360px] flex-1 px-4 py-10">
        <div className="mb-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-md bg-[#0f2927] px-4 py-2 text-sm font-bold text-white transition hover:bg-[#eab308] hover:text-[#071615]"
          >
            <ArrowLeft size={16} /> Voltar para a página inicial
          </Link>
        </div>

        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Package size={32} className="text-[#eab308]" />
            <div>
              <h1 className="text-3xl font-extrabold">Meus Pedidos</h1>
              <p className="text-sm text-white/85">
                Selecione um pedido para ver os detalhes e códigos de ativação.
              </p>
            </div>
          </div>

          <Link
            href="/produtos"
            className="rounded-md bg-[#eab308] px-5 py-2.5 text-sm font-extrabold text-[#071615] transition hover:brightness-110"
          >
            Continuar comprando
          </Link>
        </div>

        {orders.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-xl bg-[#0f2927] px-6 py-16 text-center shadow-xl">
            <ShoppingBag size={52} className="text-[#eab308]" />
            <h2 className="mt-4 text-2xl font-bold">
              Você ainda não fez nenhum pedido
            </h2>
            <p className="mt-2 text-sm text-white/90">
              Assim que finalizar uma compra, seus pedidos e chaves digitais
              aparecerão aqui.
            </p>
            <div className="mt-6 flex gap-3">
              <Link
                href="/produtos"
                className="rounded-md bg-[#eab308] px-6 py-3 font-bold text-[#071615] transition hover:brightness-110"
              >
                Ver jogos
              </Link>
              <Link
                href="/"
                className="rounded-md bg-[#071615] px-6 py-3 font-bold text-white transition hover:bg-[#0d3b37]"
              >
                Voltar para o início
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid gap-6 lg:grid-cols-[380px_1fr]">
            {/* Selectable Orders List */}
            <div className="space-y-3">
              {orders.map((order) => {
                const isSelected = selectedOrder?.id === order.id;
                const itemCount = order.items.reduce(
                  (acc, item) => acc + item.quantity,
                  0
                );
                return (
                  <button
                    key={order.id}
                    type="button"
                    onClick={() => setSelectedId(order.id)}
                    className={`w-full rounded-xl p-4 text-left transition ${
                      isSelected
                        ? "bg-[#0d3b37] ring-2 ring-[#eab308] shadow-xl"
                        : "bg-[#0f2927] hover:bg-[#0d3b37]/70"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-extrabold text-[#eab308]">
                        {order.id}
                      </span>
                      <span className="text-xs text-white/90">{order.date}</span>
                    </div>
                    <p className="mt-1 text-xs text-white/80">
                      {itemCount} {itemCount === 1 ? "item" : "itens"}
                    </p>
                    <div className="mt-3 flex items-center justify-between">
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#071615]/60 px-2.5 py-0.5 text-[11px] font-bold text-[#4ade80]">
                        <CheckCircle2 size={12} /> Entregue
                      </span>
                      <span className="text-base font-extrabold text-white">
                        {formatPrice(order.total)}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Selected Order Details */}
            {selectedOrder && (
              <div className="h-fit rounded-xl bg-[#0f2927] p-6 shadow-xl">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/15 pb-4">
                  <div>
                    <p className="text-xs uppercase tracking-wider text-white/85">
                      Detalhes do pedido
                    </p>
                    <h2 className="text-2xl font-extrabold text-[#eab308]">
                      {selectedOrder.id}
                    </h2>
                  </div>
                  <div className="text-right">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#071615] px-3 py-1 text-xs font-bold text-[#4ade80]">
                      <CheckCircle2 size={14} /> Pagamento aprovado
                    </span>
                    <p className="mt-1 text-xs text-white/90">
                      Realizado em {selectedOrder.date}
                    </p>
                  </div>
                </div>

                <div className="mt-5 space-y-4">
                  {selectedOrder.items.map((item, idx) => {
                    const code = generateKey(selectedOrder.id, idx);
                    return (
                      <div
                        key={idx}
                        className="rounded-lg bg-[#071615] p-4"
                      >
                        <div className="flex items-center justify-between gap-4">
                          <div>
                            <p className="font-bold text-white">
                              {item.quantity}x {item.name}
                            </p>
                            <p className="text-xs text-white/85">
                              Entrega digital imediata
                            </p>
                          </div>
                          <p className="font-extrabold text-[#eab308]">
                            {formatPrice(item.price * item.quantity)}
                          </p>
                        </div>

                        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-md bg-[#0f2927]/50 px-3 py-2 text-xs">
                          <span className="flex items-center gap-2 font-mono text-white/90">
                            <KeyRound size={14} className="text-[#eab308]" />
                            {code}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleCopyKey(code)}
                            className="flex items-center gap-1 rounded bg-[#071615] px-2.5 py-1 font-bold text-[#eab308] transition hover:bg-[#eab308] hover:text-[#071615]"
                          >
                            <Copy size={12} /> Copiar chave
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-white/15 pt-4 text-xl font-extrabold">
                  <span>Total pago</span>
                  <span className="text-[#eab308]">
                    {formatPrice(selectedOrder.total)}
                  </span>
                </div>
              </div>
            )}
          </div>
        )}
      </section>

      <Footer />
    </main>
  );
}
