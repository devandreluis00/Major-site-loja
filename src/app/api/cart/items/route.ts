import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getOrCreateActiveCart, serializeCart } from "@/lib/cart";

const addItemSchema = z.object({
  productId: z.string().min(1, "productId é obrigatório"),
  quantity: z.number().int().min(1).max(99).default(1),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = addItemSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Dados inválidos." },
        { status: 400 }
      );
    }

    const { productId, quantity } = parsed.data;
    const product = await prisma.product.findUnique({
      where: { id: productId },
    });

    if (!product) {
      return NextResponse.json(
        { error: "Produto não encontrado." },
        { status: 404 }
      );
    }

    const cart = await getOrCreateActiveCart();
    const existingItem = cart.items.find((i) => i.productId === productId);
    const nextQty = (existingItem?.quantity ?? 0) + quantity;

    if (product.deliveryType === "PHYSICAL" && nextQty > product.stockQuantity) {
      return NextResponse.json(
        {
          error: `Estoque insuficiente. Disponível: ${product.stockQuantity} unidade(s).`,
        },
        { status: 409 }
      );
    }

    await prisma.cartItem.upsert({
      where: {
        cartId_productId: {
          cartId: cart.id,
          productId,
        },
      },
      create: {
        cartId: cart.id,
        productId,
        quantity,
      },
      update: {
        quantity: { increment: quantity },
      },
    });

    const updatedCart = await prisma.cart.findUniqueOrThrow({
      where: { id: cart.id },
      include: {
        items: { include: { product: true }, orderBy: { createdAt: "asc" } },
      },
    });

    return NextResponse.json({ cart: serializeCart(updatedCart) });
  } catch (error) {
    console.error("POST /api/cart/items error:", error);
    return NextResponse.json(
      { error: "Erro ao adicionar item ao carrinho." },
      { status: 500 }
    );
  }
}
