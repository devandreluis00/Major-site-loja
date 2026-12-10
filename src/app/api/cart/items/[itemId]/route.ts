import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getOrCreateActiveCart, serializeCart } from "@/lib/cart";

const updateItemSchema = z.object({
  quantity: z.number().int().max(99),
});

export async function PATCH(
  request: Request,
  context: { params: Promise<{ itemId: string }> }
) {
  try {
    const { itemId } = await context.params;
    const body = await request.json();
    const parsed = updateItemSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Quantidade inválida." },
        { status: 400 }
      );
    }

    const cart = await getOrCreateActiveCart();
    const existingItem = cart.items.find((i) => i.id === itemId);

    if (!existingItem) {
      return NextResponse.json(
        { error: "Item não encontrado no seu carrinho." },
        { status: 404 }
      );
    }

    const { quantity } = parsed.data;

    if (quantity <= 0) {
      await prisma.cartItem.delete({ where: { id: itemId } });
    } else {
      if (
        existingItem.product.deliveryType === "PHYSICAL" &&
        quantity > existingItem.product.stockQuantity
      ) {
        return NextResponse.json(
          {
            error: `Estoque insuficiente. Disponível: ${existingItem.product.stockQuantity} unidade(s).`,
          },
          { status: 409 }
        );
      }

      await prisma.cartItem.update({
        where: { id: itemId },
        data: { quantity },
      });
    }

    const updatedCart = await prisma.cart.findUniqueOrThrow({
      where: { id: cart.id },
      include: {
        items: { include: { product: true }, orderBy: { createdAt: "asc" } },
      },
    });

    return NextResponse.json({ cart: serializeCart(updatedCart) });
  } catch (error) {
    console.error("PATCH /api/cart/items/[itemId] error:", error);
    return NextResponse.json(
      { error: "Erro ao atualizar quantidade." },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ itemId: string }> }
) {
  try {
    const { itemId } = await context.params;
    const cart = await getOrCreateActiveCart();
    const existingItem = cart.items.find((i) => i.id === itemId);

    if (!existingItem) {
      return NextResponse.json(
        { error: "Item não encontrado no seu carrinho." },
        { status: 404 }
      );
    }

    await prisma.cartItem.delete({ where: { id: itemId } });

    const updatedCart = await prisma.cart.findUniqueOrThrow({
      where: { id: cart.id },
      include: {
        items: { include: { product: true }, orderBy: { createdAt: "asc" } },
      },
    });

    return NextResponse.json({ cart: serializeCart(updatedCart) });
  } catch (error) {
    console.error("DELETE /api/cart/items/[itemId] error:", error);
    return NextResponse.json(
      { error: "Erro ao remover item." },
      { status: 500 }
    );
  }
}
