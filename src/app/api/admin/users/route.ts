import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";

export async function GET() {
  try {
    const admin = await requireAdmin();
    if (!admin) {
      return NextResponse.json({ error: "Acesso negado." }, { status: 403 });
    }

    const users = await prisma.user.findMany({
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        displayName: true,
        fullName: true,
        email: true,
        phone: true,
        cpf: true,
        balance: true,
        isAdmin: true,
        createdAt: true,
        _count: { select: { orders: true } },
      },
    });

    return NextResponse.json({
      users: users.map((u) => ({
        ...u,
        createdAt: u.createdAt.toLocaleDateString("pt-BR"),
        ordersCount: u._count.orders,
      })),
    });
  } catch (error) {
    console.error("GET /api/admin/users error:", error);
    return NextResponse.json(
      { error: "Erro ao listar clientes." },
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
    const id = String(body.id ?? "");
    const isAdmin = Boolean(body.isAdmin);

    if (!id) {
      return NextResponse.json({ error: "ID inválido." }, { status: 400 });
    }

    const updated = await prisma.user.update({
      where: { id },
      data: { isAdmin },
      select: { id: true, isAdmin: true },
    });

    return NextResponse.json({ user: updated });
  } catch (error) {
    console.error("PATCH /api/admin/users error:", error);
    return NextResponse.json(
      { error: "Erro ao atualizar permissão." },
      { status: 500 }
    );
  }
}
