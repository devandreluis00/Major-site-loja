import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSessionUserId } from "@/lib/auth";

export async function POST(request: Request) {
  try {
    const userId = await getSessionUserId();
    if (!userId) {
      return NextResponse.json(
        { error: "Faça login para adicionar saldo à sua carteira." },
        { status: 401 }
      );
    }

    const body = await request.json();
    const amount = Number(body.amount);

    if (!Number.isFinite(amount) || amount <= 0 || amount > 5000) {
      return NextResponse.json(
        { error: "Informe um valor válido entre R$ 1,00 e R$ 5.000,00." },
        { status: 400 }
      );
    }

    const roundedAmount = Number(amount.toFixed(2));

    const updated = await prisma.user.update({
      where: { id: userId },
      data: {
        balance: { increment: roundedAmount },
      },
      select: {
        id: true,
        balance: true,
      },
    });

    return NextResponse.json({
      ok: true,
      deposited: roundedAmount,
      balance: updated.balance,
    });
  } catch (error) {
    console.error("POST /api/wallet/deposit error:", error);
    return NextResponse.json(
      { error: "Erro ao adicionar saldo na carteira." },
      { status: 500 }
    );
  }
}
