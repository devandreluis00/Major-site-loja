import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUserId } from "@/lib/auth";

function generateKey(code: string, index: number) {
  const clean = code.replace(/[^A-Z0-9]/g, "").padEnd(6, "X");
  return `MEJOR-${clean.slice(0, 4)}-${(1000 + index * 371) % 9999}-${clean.slice(-4)}`;
}

export async function POST(request: Request) {
  try {
    const userId = await getSessionUserId();
    if (!userId) {
      return NextResponse.json(
        { error: "Faça login para finalizar o pedido." },
        { status: 401 }
      );
    }

    const body = await request.json();
    const items: { name: string; quantity: number; price: number }[] =
      Array.isArray(body.items) ? body.items : [];
    const discountPercent = Number(body.discountPercent ?? 0);
    const paymentMethod = String(body.paymentMethod ?? "pix");
    const billing =
      body.billing && typeof body.billing === "object"
        ? {
            fullName: String(body.billing.fullName ?? "").trim(),
            cpf: String(body.billing.cpf ?? "").trim(),
            cep: String(body.billing.cep ?? "").trim(),
            street: String(body.billing.street ?? "").trim(),
            number: String(body.billing.number ?? "").trim(),
            complement: String(body.billing.complement ?? "").trim(),
            neighborhood: String(body.billing.neighborhood ?? "").trim(),
            city: String(body.billing.city ?? "").trim(),
            state: String(body.billing.state ?? "").trim(),
          }
        : null;

    if (items.length === 0) {
      return NextResponse.json(
        { error: "Carrinho vazio." },
        { status: 400 }
      );
    }

    const validatedItems: { name: string; price: number; quantity: number }[] = [];
    for (const item of items) {
      const price = Number(item?.price);
      const quantity = Number(item?.quantity);
      const name = typeof item?.name === "string" ? item.name.trim() : "";

      if (
        !name ||
        !Number.isFinite(price) ||
        price <= 0 ||
        !Number.isInteger(quantity) ||
        quantity <= 0
      ) {
        return NextResponse.json(
          { error: "Itens do carrinho inválidos." },
          { status: 400 }
        );
      }

      validatedItems.push({ name, price, quantity });
    }

    const subtotal = validatedItems.reduce(
      (acc, item) => acc + item.price * item.quantity,
      0
    );
    const discountValue =
      Number.isFinite(discountPercent) &&
      discountPercent > 0 &&
      discountPercent <= 90
        ? subtotal * (discountPercent / 100)
        : 0;
    const total = Math.max(0, Number((subtotal - discountValue).toFixed(2)));

    const code = `MJ-${Math.floor(100000 + Math.random() * 900000)}`;

    const order = await prisma.$transaction(async (tx) => {
      if (paymentMethod === "wallet") {
        const deducted = await tx.user.updateMany({
          where: {
            id: userId,
            balance: { gte: total },
          },
          data: {
            balance: { decrement: total },
          },
        });

        if (deducted.count === 0) {
          throw new Error("INSUFFICIENT_BALANCE");
        }
      }

      return tx.order.create({
        data: {
          code,
          userId,
          total,
          status: paymentMethod === "boleto" ? "PENDING" : "PAID",
          items: {
            create: validatedItems.map((item, idx) => ({
              productName: item.name,
              quantity: item.quantity,
              unitPrice: item.price,
              activationKey: generateKey(code, idx),
            })),
          },
        },
        include: { items: true, user: true },
      });
    });

    return NextResponse.json({
      order: {
        id: order.code,
        date: order.createdAt.toLocaleDateString("pt-BR"),
        total: order.total,
        paymentMethod,
        paymentProvider:
          paymentMethod === "stripe"
            ? "stripe"
            : paymentMethod === "wallet"
              ? "wallet"
              : "pix",
        billing,
        customerName: billing?.fullName || order.user.fullName,
        customerEmail: order.user.email,
        items: order.items.map((item) => ({
          name: item.productName,
          quantity: item.quantity,
          price: item.unitPrice,
        })),
      },
    });
  } catch (error) {
    if (error instanceof Error && error.message === "INSUFFICIENT_BALANCE") {
      return NextResponse.json(
        { error: "Saldo insuficiente na carteira MEJOR." },
        { status: 400 }
      );
    }
    console.error("POST /api/orders error:", error);
    return NextResponse.json(
      { error: "Erro ao salvar pedido no banco." },
      { status: 500 }
    );
  }
}
