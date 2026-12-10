import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { setSessionCookie, verifyPassword } from "@/lib/auth";
import { getGuestToken, mergeGuestCart } from "@/lib/cart";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const email = String(body.email ?? "").trim().toLowerCase();
    const password = String(body.password ?? "");

    if (!email || !password) {
      return NextResponse.json(
        { error: "Informe e-mail e senha." },
        { status: 400 }
      );
    }

    const user = await prisma.user.findUnique({ where: { email } });
    if (!user || !verifyPassword(password, user.passwordHash)) {
      return NextResponse.json(
        { error: "E-mail ou senha incorretos." },
        { status: 401 }
      );
    }

    await setSessionCookie(user.id);
    const guestToken = await getGuestToken();
    await mergeGuestCart(user.id, guestToken);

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
    });
  } catch (error) {
    console.error("POST /api/auth/login error:", error);
    return NextResponse.json(
      { error: "Erro ao entrar. Verifique a conexão com o banco de dados." },
      { status: 500 }
    );
  }
}
