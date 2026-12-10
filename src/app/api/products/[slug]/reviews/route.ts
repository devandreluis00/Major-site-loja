import crypto from "crypto";
import { NextResponse } from "next/server";
import { getSessionUserId } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import type { ProductReview } from "@/lib/catalog";

export async function POST(
  request: Request,
  context: { params: Promise<{ slug: string }> }
) {
  try {
    const userId = await getSessionUserId();
    if (!userId) {
      return NextResponse.json(
        { error: "Você precisa estar logado para enviar uma avaliação." },
        { status: 401 }
      );
    }

    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: { id: true, displayName: true },
    });

    if (!user) {
      return NextResponse.json(
        { error: "Usuário não encontrado." },
        { status: 401 }
      );
    }

    const body = await request.json().catch(() => null);
    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { error: "Corpo da requisição inválido." },
        { status: 400 }
      );
    }

    const { rating, comment } = body as { rating?: unknown; comment?: unknown };

    if (
      typeof rating !== "number" ||
      !Number.isInteger(rating) ||
      rating < 1 ||
      rating > 5
    ) {
      return NextResponse.json(
        { error: "A nota deve ser um número inteiro entre 1 e 5." },
        { status: 400 }
      );
    }

    const trimmedComment = typeof comment === "string" ? comment.trim() : "";
    if (!trimmedComment) {
      return NextResponse.json(
        { error: "O comentário não pode estar vazio." },
        { status: 400 }
      );
    }

    if (trimmedComment.length > 500) {
      return NextResponse.json(
        { error: "O comentário deve ter no máximo 500 caracteres." },
        { status: 400 }
      );
    }

    const { slug } = await context.params;
    const product = await prisma.product.findUnique({
      where: { slug },
    });

    if (!product) {
      return NextResponse.json(
        { error: "Produto não encontrado." },
        { status: 404 }
      );
    }

    const existingReviews: ProductReview[] = Array.isArray(product.reviews)
      ? (product.reviews as unknown as ProductReview[])
      : [];

    const newReview: ProductReview = {
      id: `rev_${crypto.randomBytes(6).toString("hex")}`,
      author: user.displayName,
      rating,
      date: new Date().toLocaleDateString("pt-BR"),
      comment: trimmedComment,
    };

    const updatedReviews = [...existingReviews, newReview];
    const avgRating = Math.round(
      updatedReviews.reduce((sum, r) => sum + Number(r.rating || 0), 0) /
        updatedReviews.length
    );

    const updatedProduct = await prisma.product.update({
      where: { id: product.id },
      data: {
        reviews: updatedReviews as unknown as object[],
        rating: Math.min(5, Math.max(1, avgRating)),
      },
    });

    return NextResponse.json(
      {
        review: newReview,
        reviews: updatedReviews,
        rating: updatedProduct.rating,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Erro ao salvar avaliação:", error);
    return NextResponse.json(
      { error: "Erro interno ao salvar avaliação." },
      { status: 500 }
    );
  }
}
