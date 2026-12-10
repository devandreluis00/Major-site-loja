import { NextResponse } from "next/server";
import { getOrCreateActiveCart, serializeCart } from "@/lib/cart";

export async function GET() {
  try {
    const cart = await getOrCreateActiveCart();
    return NextResponse.json({ cart: serializeCart(cart) });
  } catch (error) {
    console.error("GET /api/cart error:", error);
    return NextResponse.json(
      { error: "Erro ao carregar carrinho." },
      { status: 500 }
    );
  }
}
