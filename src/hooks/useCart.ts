"use client";

import { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";
import type { SerializedCart } from "@/lib/cart";

const EMPTY_CART: SerializedCart = {
  id: "",
  couponCode: null,
  discountPercent: 0,
  items: [],
  subtotal_cents: 0,
  discount_cents: 0,
  total_cents: 0,
  hasOutOfStock: false,
};

function recalculateTotals(cart: SerializedCart): SerializedCart {
  const items = cart.items.map((item) => ({
    ...item,
    lineTotalCents: item.unitPriceCents * item.quantity,
    outOfStock:
      item.type === "PHYSICAL" && item.quantity > item.stockQuantity,
  }));
  const subtotal_cents = items.reduce((acc, i) => acc + i.lineTotalCents, 0);
  const discount_cents =
    cart.discountPercent > 0
      ? Math.round((subtotal_cents * cart.discountPercent) / 100)
      : 0;
  return {
    ...cart,
    items,
    subtotal_cents,
    discount_cents,
    total_cents: Math.max(0, subtotal_cents - discount_cents),
    hasOutOfStock: items.some((i) => i.outOfStock),
  };
}

export function useCart() {
  const [cart, setCart] = useState<SerializedCart>(EMPTY_CART);
  const [loading, setLoading] = useState(true);

  const fetchCart = useCallback(async () => {
    try {
      const res = await fetch("/api/cart", { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        if (data.cart) setCart(data.cart);
      }
    } catch {
      // Ignore network errors
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCart();
  }, [fetchCart]);

  const addItem = useCallback(async (productId: string, quantity = 1) => {
    try {
      const res = await fetch("/api/cart/items", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId, quantity }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || "Não foi possível adicionar ao carrinho.");
        return false;
      }
      setCart(data.cart);
      toast.success("Item adicionado ao carrinho!");
      return true;
    } catch {
      toast.error("Erro de conexão ao adicionar item.");
      return false;
    }
  }, []);

  // Optimistic UI quantity update with automatic rollback on stock/API error
  const updateItemQuantity = useCallback(
    async (itemId: string, quantity: number) => {
      const previous = cart;

      const optimisticItems =
        quantity <= 0
          ? cart.items.filter((i) => i.id !== itemId)
          : cart.items.map((i) =>
              i.id === itemId ? { ...i, quantity } : i
            );

      setCart(recalculateTotals({ ...cart, items: optimisticItems }));

      try {
        const res = await fetch(`/api/cart/items/${itemId}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ quantity }),
        });
        const data = await res.json();
        if (!res.ok) {
          setCart(previous);
          toast.error(data.error || "Estoque insuficiente.");
          return false;
        }
        setCart(data.cart);
        return true;
      } catch {
        setCart(previous);
        toast.error("Erro ao atualizar quantidade.");
        return false;
      }
    },
    [cart]
  );

  const removeItem = useCallback(
    async (itemId: string) => {
      const previous = cart;
      setCart(
        recalculateTotals({
          ...cart,
          items: cart.items.filter((i) => i.id !== itemId),
        })
      );

      try {
        const res = await fetch(`/api/cart/items/${itemId}`, {
          method: "DELETE",
        });
        const data = await res.json();
        if (!res.ok) {
          setCart(previous);
          toast.error(data.error || "Erro ao remover item.");
          return false;
        }
        setCart(data.cart);
        return true;
      } catch {
        setCart(previous);
        toast.error("Erro de conexão ao remover item.");
        return false;
      }
    },
    [cart]
  );

  const applyCoupon = useCallback(async (code: string | null) => {
    try {
      const res = await fetch("/api/cart/coupon", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || "Cupom inválido.");
        return false;
      }
      setCart(data.cart);
      if (code) {
        toast.success(`Cupom ${code.toUpperCase()} aplicado!`);
      } else {
        toast("Cupom removido.");
      }
      return true;
    } catch {
      toast.error("Erro ao aplicar cupom.");
      return false;
    }
  }, []);

  const itemCount = cart.items.reduce((acc, i) => acc + i.quantity, 0);

  return {
    cart,
    itemCount,
    loading,
    refreshCart: fetchCart,
    addItem,
    updateItemQuantity,
    removeItem,
    applyCoupon,
  };
}
