"use client";

import { useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  Minus,
  Plus,
  ShoppingBag,
  Tag,
  Trash2,
  X,
} from "lucide-react";
import { useCart } from "@/hooks/useCart";
import { formatCentsBRL } from "@/lib/cart";

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
}

export function CartDrawer({ open, onClose }: CartDrawerProps) {
  const { cart, loading, updateItemQuantity, removeItem, applyCoupon } =
    useCart();
  const [couponInput, setCouponInput] = useState("");

  if (!open) return null;

  const handleCouponSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponInput.trim()) return;
    const ok = await applyCoupon(couponInput.trim());
    if (ok) setCouponInput("");
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-[1px]"
        onClick={onClose}
      />

      {/* Drawer Panel */}
      <aside className="relative z-10 flex h-full w-full max-w-md flex-col bg-[#071615] text-white shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/15 bg-[#0f2927] px-5 py-4">
          <div className="flex items-center gap-2">
            <ShoppingBag size={20} className="text-[#eab308]" />
            <h2 className="text-lg font-extrabold">Seu Carrinho</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar carrinho"
            className="grid size-8 place-items-center rounded-md transition hover:bg-black/20"
          >
            <X size={20} />
          </button>
        </div>

        {/* Out of stock warning */}
        {cart.hasOutOfStock && (
          <div className="flex items-start gap-2.5 border-b border-red-500/30 bg-red-950/70 px-5 py-3 text-xs text-red-200">
            <AlertTriangle size={16} className="mt-0.5 shrink-0 text-red-400" />
            <p>
              Um ou mais itens estão sem estoque suficiente. Ajuste a quantidade
              ou remova o item para prosseguir ao checkout.
            </p>
          </div>
        )}

        {/* Items list */}
        <div className="flex-1 space-y-3 overflow-y-auto p-5">
          {loading ? (
            <p className="py-12 text-center text-sm text-white/80">
              Carregando carrinho...
            </p>
          ) : cart.items.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-center">
              <ShoppingBag size={44} className="text-[#eab308]/70" />
              <p className="mt-3 text-base font-bold">Carrinho vazio</p>
              <p className="mt-1 text-xs text-white/85">
                Adicione jogos ou moedas para começar.
              </p>
            </div>
          ) : (
            cart.items.map((item) => (
              <div
                key={item.id}
                className={`flex gap-3 rounded-lg bg-[#0f2927] p-3 shadow ${
                  item.outOfStock ? "ring-2 ring-red-500" : ""
                }`}
              >
                <img
                  src={item.imageUrl}
                  alt={item.name}
                  className="h-16 w-20 shrink-0 rounded object-cover"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <p className="truncate text-sm font-bold">{item.name}</p>
                    <button
                      type="button"
                      onClick={() => removeItem(item.id)}
                      aria-label={`Remover ${item.name}`}
                      className="text-white/80 transition hover:text-red-400"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>

                  <div className="mt-1 flex items-center gap-2">
                    <span
                      className={`rounded px-1.5 py-0.5 text-[10px] font-extrabold uppercase ${
                        item.type === "DIGITAL"
                          ? "bg-[#071615] text-[#eab308]"
                          : "bg-blue-900 text-blue-200"
                      }`}
                    >
                      {item.type === "DIGITAL" ? "Digital" : "Físico"}
                    </span>
                    {item.outOfStock && (
                      <span className="text-[10px] font-bold text-red-300">
                        Sem estoque (disp.: {item.stockQuantity})
                      </span>
                    )}
                  </div>

                  <div className="mt-2.5 flex items-center justify-between">
                    <span className="text-sm font-extrabold text-[#eab308]">
                      {formatCentsBRL(item.unitPriceCents)}
                    </span>

                    <div className="flex items-center rounded bg-[#071615]">
                      <button
                        type="button"
                        onClick={() =>
                          updateItemQuantity(item.id, item.quantity - 1)
                        }
                        aria-label="Diminuir"
                        className="grid size-7 place-items-center hover:text-[#eab308]"
                      >
                        <Minus size={13} />
                      </button>
                      <span className="w-7 text-center text-xs font-bold">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          updateItemQuantity(item.id, item.quantity + 1)
                        }
                        aria-label="Aumentar"
                        className="grid size-7 place-items-center hover:text-[#eab308]"
                      >
                        <Plus size={13} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer: Coupon + Totals + Checkout CTA */}
        {cart.items.length > 0 && (
          <div className="border-t border-white/15 bg-[#0f2927] p-5">
            <form onSubmit={handleCouponSubmit} className="mb-4 flex gap-2">
              <div className="flex h-10 flex-1 items-center rounded-md bg-[#071615] px-3 ring-1 ring-white/10 focus-within:ring-[#eab308]">
                <Tag size={14} className="mr-2 text-[#eab308]" />
                <input
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value)}
                  placeholder="Cupom (MEJOR10, VIP20)"
                  className="w-full bg-transparent text-xs uppercase outline-none placeholder:text-white/90"
                />
              </div>
              <button
                type="submit"
                className="rounded-md bg-[#071615] px-3.5 text-xs font-bold text-[#eab308] transition hover:bg-[#eab308] hover:text-[#071615]"
              >
                Aplicar
              </button>
            </form>

            {cart.couponCode && (
              <div className="mb-3 flex items-center justify-between rounded bg-[#071615]/60 px-3 py-1.5 text-xs">
                <span className="font-semibold text-[#4ade80]">
                  Cupom {cart.couponCode} (-{cart.discountPercent}%)
                </span>
                <button
                  type="button"
                  onClick={() => applyCoupon(null)}
                  className="text-white/85 hover:text-red-400"
                >
                  Remover
                </button>
              </div>
            )}

            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between text-white/80">
                <span>Subtotal</span>
                <span>{formatCentsBRL(cart.subtotal_cents)}</span>
              </div>
              {cart.discount_cents > 0 && (
                <div className="flex justify-between text-[#4ade80]">
                  <span>Descontos</span>
                  <span>-{formatCentsBRL(cart.discount_cents)}</span>
                </div>
              )}
              <div className="flex justify-between text-white/80">
                <span>Frete</span>
                <span>Calculado no checkout</span>
              </div>
              <div className="flex justify-between border-t border-white/15 pt-2 text-base font-extrabold">
                <span>Total</span>
                <span className="text-[#eab308]">
                  {formatCentsBRL(cart.total_cents)}
                </span>
              </div>
            </div>

            {cart.hasOutOfStock ? (
              <button
                type="button"
                disabled
                className="mt-4 h-12 w-full cursor-not-allowed rounded-md bg-white/20 text-sm font-extrabold text-white/80"
              >
                Ajuste os itens indisponíveis
              </button>
            ) : (
              <Link
                href="/carrinho"
                onClick={onClose}
                className="mt-4 flex h-12 w-full items-center justify-center rounded-md bg-[#eab308] text-sm font-extrabold text-[#071615] transition hover:brightness-110"
              >
                Ir para o Checkout
              </Link>
            )}
          </div>
        )}
      </aside>
    </div>
  );
}
