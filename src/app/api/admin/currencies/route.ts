import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";

export async function POST(request: Request) {
  try {
    const admin = await requireAdmin();
    if (!admin) {
      return NextResponse.json({ error: "Acesso negado." }, { status: 403 });
    }

    const body = await request.json();
    const created = await prisma.gameCurrency.create({
      data: {
        slug: String(body.slug),
        gameName: String(body.gameName),
        currencyName: String(body.currencyName),
        logo: String(body.logo || "/fortnite/f91ff.png"),
        banner: String(body.banner || "/fortnite/49b1c.png"),
      },
    });

    return NextResponse.json({
      currency: {
        slug: created.slug,
        gameName: created.gameName,
        currencyName: created.currencyName,
        logo: created.logo,
        banner: created.banner,
        packs: [],
      },
    });
  } catch (error) {
    console.error("POST /api/admin/currencies error:", error);
    return NextResponse.json(
      { error: "Erro ao criar moeda de jogo." },
      { status: 500 }
    );
  }
}
