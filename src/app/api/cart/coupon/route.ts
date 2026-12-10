import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import {
  getOrCreateActiveCart,
  serializeCart,
  SERVER_COUPONS,
} from "@/lib/cart";

const couponSchema = z.object({
  code: z.string().nullable(),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = couponSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Código de cupom inválido." },
        { status: 400 }
      );
    }

    const cart = await getOrCreateActiveCart();
    const rawCode = parsed.data.code?.trim().toUpperCase() || null;

    if (rawCode && !SERVER_COUPONS[rawCode]) {
      return NextResponse.json(
        { error: "Cupom inválido ou expirado. Tente MEJOR10 ou VIP20." },
        { status: 400 }
      );
    }

    const updatedCart = await prisma.cart.update({
      where: { id: cart.id },
      data: { couponCode: rawCode },
      include: {
        items: { include: { product: true }, orderBy: { createdAt: "asc" } },
      },
    });

    return NextResponse.json({ cart: serializeCart(updatedCart) });
  } catch (error) {
    console.error("POST /api/cart/coupon error:", error);
    return NextResponse.json(
      { error: "Erro ao aplicar cupom." },
      { status: 500 }
    );
  }
}
