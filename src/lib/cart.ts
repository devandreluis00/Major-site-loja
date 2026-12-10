import crypto from "crypto";
import { cookies } from "next/headers";
import { prisma } from "@/lib/prisma";
import { getSessionUserId } from "@/lib/auth";

export const GUEST_CART_COOKIE = "mejor_guest_cart";
const THIRTY_DAYS_MS = 1000 * 60 * 60 * 24 * 30;

export const SERVER_COUPONS: Record<string, number> = {
  MEJOR10: 10,
  VIP20: 20,
};

export interface SerializedCartItem {
  id: string;
  productId: string;
  slug: string;
  name: string;
  imageUrl: string;
  type: "PHYSICAL" | "DIGITAL";
  unitPriceCents: number;
  lineTotalCents: number;
  quantity: number;
  stockQuantity: number;
  outOfStock: boolean;
}

export interface SerializedCart {
  id: string;
  couponCode: string | null;
  discountPercent: number;
  items: SerializedCartItem[];
  subtotal_cents: number;
  discount_cents: number;
  total_cents: number;
  hasOutOfStock: boolean;
}

export async function getGuestToken(): Promise<string | null> {
  const cookieStore = await cookies();
  return cookieStore.get(GUEST_CART_COOKIE)?.value ?? null;
}

export async function ensureGuestToken(): Promise<string> {
  const existing = await getGuestToken();
  if (existing) return existing;

  const token = crypto.randomBytes(24).toString("hex");
  const cookieStore = await cookies();
  cookieStore.set(GUEST_CART_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });
  return token;
}

export async function clearGuestToken() {
  const cookieStore = await cookies();
  cookieStore.delete(GUEST_CART_COOKIE);
}

export async function getOrCreateActiveCart() {
  const userId = await getSessionUserId();
  const expiresAt = new Date(Date.now() + THIRTY_DAYS_MS);

  if (userId) {
    let cart = await prisma.cart.findFirst({
      where: { userId },
      include: { items: { include: { product: true }, orderBy: { createdAt: "asc" } } },
    });

    if (!cart) {
      cart = await prisma.cart.create({
        data: { userId, expiresAt },
        include: { items: { include: { product: true }, orderBy: { createdAt: "asc" } } },
      });
    }
    return cart;
  }

  const guestToken = await ensureGuestToken();
  let cart = await prisma.cart.findUnique({
    where: { guestToken },
    include: { items: { include: { product: true }, orderBy: { createdAt: "asc" } } },
  });

  if (!cart) {
    cart = await prisma.cart.create({
      data: { guestToken, expiresAt },
      include: { items: { include: { product: true }, orderBy: { createdAt: "asc" } } },
    });
  }

  return cart;
}

export async function mergeGuestCart(userId: string, guestToken: string | null) {
  if (!guestToken) return;

  const guestCart = await prisma.cart.findUnique({
    where: { guestToken },
    include: { items: true },
  });

  if (!guestCart) return;

  const expiresAt = new Date(Date.now() + THIRTY_DAYS_MS);

  await prisma.$transaction(async (tx) => {
    let userCart = await tx.cart.findFirst({
      where: { userId },
    });

    if (!userCart) {
      userCart = await tx.cart.create({
        data: {
          userId,
          couponCode: guestCart.couponCode,
          expiresAt,
        },
      });
    } else if (!userCart.couponCode && guestCart.couponCode) {
      await tx.cart.update({
        where: { id: userCart.id },
        data: { couponCode: guestCart.couponCode },
      });
    }

    for (const item of guestCart.items) {
      await tx.cartItem.upsert({
        where: {
          cartId_productId: {
            cartId: userCart.id,
            productId: item.productId,
          },
        },
        create: {
          cartId: userCart.id,
          productId: item.productId,
          quantity: item.quantity,
        },
        update: {
          quantity: { increment: item.quantity },
        },
      });
    }

    await tx.cart.delete({ where: { id: guestCart.id } });
  });

  await clearGuestToken();
}

export function serializeCart(cart: {
  id: string;
  couponCode: string | null;
  items: {
    id: string;
    productId: string;
    quantity: number;
    product: {
      slug: string;
      name: string;
      image: string;
      price: number;
      priceCents: number;
      deliveryType: string;
      stockQuantity: number;
    };
  }[];
}): SerializedCart {
  const items: SerializedCartItem[] = cart.items.map((item) => {
    const unitPriceCents =
      item.product.priceCents > 0
        ? item.product.priceCents
        : Math.round(item.product.price * 100);
    const type: "PHYSICAL" | "DIGITAL" =
      item.product.deliveryType === "PHYSICAL" ? "PHYSICAL" : "DIGITAL";
    const outOfStock =
      type === "PHYSICAL" && item.quantity > item.product.stockQuantity;

    return {
      id: item.id,
      productId: item.productId,
      slug: item.product.slug,
      name: item.product.name,
      imageUrl: item.product.image,
      type,
      unitPriceCents,
      lineTotalCents: unitPriceCents * item.quantity,
      quantity: item.quantity,
      stockQuantity: item.product.stockQuantity,
      outOfStock,
    };
  });

  const subtotal_cents = items.reduce(
    (acc, item) => acc + item.lineTotalCents,
    0
  );

  const normalizedCode = cart.couponCode?.toUpperCase() ?? null;
  const discountPercent = normalizedCode
    ? SERVER_COUPONS[normalizedCode] ?? 0
    : 0;
  const discount_cents =
    discountPercent > 0
      ? Math.round((subtotal_cents * discountPercent) / 100)
      : 0;
  const total_cents = Math.max(0, subtotal_cents - discount_cents);
  const hasOutOfStock = items.some((i) => i.outOfStock);

  return {
    id: cart.id,
    couponCode: discountPercent > 0 ? normalizedCode : null,
    discountPercent,
    items,
    subtotal_cents,
    discount_cents,
    total_cents,
    hasOutOfStock,
  };
}

export function formatCentsBRL(cents: number): string {
  return (cents / 100).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}
