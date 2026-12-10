import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";

export async function POST(
  request: Request,
  context: { params: Promise<{ slug: string }> }
) {
  try {
    const admin = await requireAdmin();
    if (!admin) {
      return NextResponse.json({ error: "Acesso negado." }, { status: 403 });
    }

    const { slug } = await context.params;
    const body = await request.json();

    const gc = await prisma.gameCurrency.findUnique({ where: { slug } });
    if (!gc) {
      return NextResponse.json(
        { error: "Moeda de jogo não encontrada." },
        { status: 404 }
      );
    }

    const created = await prisma.currencyPack.create({
      data: {
        slug: String(body.slug || `${slug}-${Date.now()}`),
        name: String(body.name),
        price: Number(body.price),
        image: String(body.image || gc.banner),
        gameCurrencyId: gc.id,
      },
    });

    return NextResponse.json({ pack: created });
  } catch (error) {
    console.error("POST /api/admin/currencies/[slug]/packs error:", error);
    return NextResponse.json(
      { error: "Erro ao criar pacote." },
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
    const updated = await prisma.currencyPack.update({
      where: { id: String(body.id) },
      data: {
        name: String(body.name),
        price: Number(body.price),
        image: String(body.image),
      },
    });

    return NextResponse.json({ pack: updated });
  } catch (error) {
    console.error("PATCH /api/admin/currencies/[slug]/packs error:", error);
    return NextResponse.json(
      { error: "Erro ao atualizar pacote." },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
  try {
    const admin = await requireAdmin();
    if (!admin) {
      return NextResponse.json({ error: "Acesso negado." }, { status: 403 });
    }

    const body = await request.json();
    await prisma.currencyPack.delete({ where: { id: String(body.id) } });
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("DELETE /api/admin/currencies/[slug]/packs error:", error);
    return NextResponse.json(
      { error: "Erro ao remover pacote." },
      { status: 500 }
    );
  }
}
