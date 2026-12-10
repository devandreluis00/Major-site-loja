import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";

export async function GET() {
  try {
    const admin = await requireAdmin();
    if (!admin) {
      return NextResponse.json(
        { error: "Acesso negado. Apenas administradores." },
        { status: 403 }
      );
    }

    const orders = await prisma.order.findMany({
      orderBy: { createdAt: "desc" },
      include: {
        user: { select: { fullName: true, email: true } },
        items: true,
      },
    });

    return NextResponse.json({
      orders: orders.map((order) => ({
        id: order.code,
        dbId: order.id,
        date: order.createdAt.toLocaleDateString("pt-BR"),
        total: order.total,
        status: order.status,
        customerName: order.user.fullName,
        customerEmail: order.user.email,
        items: order.items.map((item) => ({
          name: item.productName,
          quantity: item.quantity,
          price: item.unitPrice,
        })),
      })),
    });
  } catch (error) {
    console.error("GET /api/admin/orders error:", error);
    return NextResponse.json(
      { error: "Erro ao listar pedidos." },
      { status: 500 }
    );
  }
}

export async function PATCH(request: Request) {
  try {
    const admin = await requireAdmin();
    if (!admin) {
      return NextResponse.json({ error: "Acesso negado." }, { status: 403 });
    }

    const body = await request.json();
    const code = String(body.code ?? "");
    const status = String(body.status ?? "PAID");

    if (!code) {
      return NextResponse.json({ error: "Pedido inválido." }, { status: 400 });
    }

    const updated = await prisma.order.update({
      where: { code },
      data: { status },
    });

    return NextResponse.json({ order: { id: updated.code, status: updated.status } });
  } catch (error) {
    console.error("PATCH /api/admin/orders error:", error);
    return NextResponse.json(
      { error: "Erro ao atualizar status do pedido." },
      { status: 500 }
    );
  }
}
