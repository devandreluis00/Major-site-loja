import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUserId } from "@/lib/auth";

export async function GET() {
  try {
    const userId = await getSessionUserId();
    if (!userId) {
      return NextResponse.json({ user: null, orders: [] });
    }

    const user = await prisma.user.findUnique({
      where: { id: userId },
      include: {
        orders: {
          orderBy: { createdAt: "desc" },
          include: { items: true },
        },
      },
    });

    if (!user) {
      return NextResponse.json({ user: null, orders: [] });
    }

    return NextResponse.json({
      user: {
        id: user.id,
        displayName: user.displayName,
        fullName: user.fullName,
        email: user.email,
        phone: user.phone,
        birthDate: user.birthDate,
        cpf: user.cpf ?? "",
        balance: user.balance,
        isAdmin: user.isAdmin,
        loggedIn: true,
      },
      preferences: {
        region: user.region,
        language: user.language,
        currency: user.currency,
      },
      orders: user.orders.map((order) => ({
        id: order.code,
        date: order.createdAt.toLocaleDateString("pt-BR"),
        total: order.total,
        customerName: user.fullName,
        customerEmail: user.email,
        items: order.items.map((item) => ({
          name: item.productName,
          quantity: item.quantity,
          price: item.unitPrice,
        })),
      })),
    });
  } catch (error) {
    console.error("GET /api/profile error:", error);
    return NextResponse.json(
      { error: "Erro ao carregar perfil." },
      { status: 500 }
    );
  }
}

export async function PATCH(request: Request) {
  try {
    const userId = await getSessionUserId();
    if (!userId) {
      return NextResponse.json({ error: "Não autenticado." }, { status: 401 });
    }

    const body = await request.json();
    const data: Record<string, unknown> = {};

    if (typeof body.displayName === "string")
      data.displayName = body.displayName.trim();
    if (typeof body.fullName === "string") data.fullName = body.fullName.trim();
    if (typeof body.email === "string")
      data.email = body.email.trim().toLowerCase();
    if (typeof body.phone === "string") data.phone = body.phone.trim();
    if (typeof body.birthDate === "string")
      data.birthDate = body.birthDate.trim();
    if (typeof body.region === "string") data.region = body.region;
    if (typeof body.language === "string") data.language = body.language;
    if (typeof body.currency === "string") data.currency = body.currency;

    const updated = await prisma.user.update({
      where: { id: userId },
      data,
    });

    return NextResponse.json({
      user: {
        id: updated.id,
        displayName: updated.displayName,
        fullName: updated.fullName,
        email: updated.email,
        phone: updated.phone,
        birthDate: updated.birthDate,
        cpf: updated.cpf ?? "",
        balance: updated.balance,
        isAdmin: updated.isAdmin,
        loggedIn: true,
      },
    });
  } catch (error) {
    console.error("PATCH /api/profile error:", error);
    return NextResponse.json(
      { error: "Erro ao atualizar perfil." },
      { status: 500 }
    );
  }
}
