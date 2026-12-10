import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { hashPassword, isValidCPF, setSessionCookie } from "@/lib/auth";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const fullName = String(body.fullName ?? "").trim();
    const email = String(body.email ?? "").trim().toLowerCase();
    const password = String(body.password ?? "");
    const phone = String(body.phone ?? "").trim();
    const birthDate = String(body.birthDate ?? "").trim();
    const cpfRaw = String(body.cpf ?? "").trim();

    if (!fullName || !email || password.length < 4) {
      return NextResponse.json(
        { error: "Preencha nome, e-mail e uma senha com pelo menos 4 caracteres." },
        { status: 400 }
      );
    }

    if (cpfRaw && !isValidCPF(cpfRaw)) {
      return NextResponse.json(
        { error: "CPF inválido. Verifique os números digitados." },
        { status: 400 }
      );
    }

    const existingEmail = await prisma.user.findUnique({ where: { email } });
    if (existingEmail) {
      return NextResponse.json(
        { error: "Já existe uma conta cadastrada com este e-mail." },
        { status: 409 }
      );
    }

    if (cpfRaw) {
      const existingCpf = await prisma.user.findUnique({
        where: { cpf: cpfRaw },
      });
      if (existingCpf) {
        return NextResponse.json(
          { error: "Já existe uma conta cadastrada com este CPF." },
          { status: 409 }
        );
      }
    }

    const displayName = fullName.split(" ")[0] || fullName;

    const user = await prisma.user.create({
      data: {
        displayName,
        fullName,
        email,
        passwordHash: hashPassword(password),
        phone,
        birthDate,
        cpf: cpfRaw || null,
        isAdmin: false,
        balance: 0,
      },
    });

    await setSessionCookie(user.id);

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
    console.error("POST /api/auth/register error:", error);
    return NextResponse.json(
      { error: "Erro ao criar conta. Verifique a conexão com o banco de dados." },
      { status: 500 }
    );
  }
}
