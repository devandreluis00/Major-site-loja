import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const admin = await requireAdmin();
    if (!admin) {
      return NextResponse.json(
        { error: "Acesso negado. Apenas administradores." },
        { status: 403 }
      );
    }

    const { id } = await context.params;
    const body = await request.json();

    const updated = await prisma.product.update({
      where: { id },
      data: {
        name: String(body.name),
        productType: body.productType === "servico" ? "servico" : "jogo",
        category: String(body.category || "Jogos"),
        price: Number(body.price),
        originalPrice:
          body.originalPrice != null ? Number(body.originalPrice) : null,
        image: String(body.image || "/fortnite/02016.png"),
        gallery: body.gallery ?? [body.image || "/fortnite/02016.png"],
        description: String(body.description || ""),
        platform: String(body.platform || "Steam Windows"),
        ageRating: body.ageRating,
        regions: String(body.regions || "Brasil, América Latina."),
        featured: Boolean(body.featured),
        relatedIds: body.relatedIds ?? [],
        technicalDetails: body.technicalDetails,
        systemRequirements: body.systemRequirements,
      },
    });

    return NextResponse.json({
      product: {
        ...updated,
        originalPrice: updated.originalPrice ?? undefined,
      },
    });
  } catch (error) {
    console.error("PATCH /api/admin/products/[id] error:", error);
    return NextResponse.json(
      { error: "Erro ao atualizar produto." },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const admin = await requireAdmin();
    if (!admin) {
      return NextResponse.json(
        { error: "Acesso negado. Apenas administradores." },
        { status: 403 }
      );
    }

    const { id } = await context.params;
    await prisma.product.delete({ where: { id } });
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("DELETE /api/admin/products/[id] error:", error);
    return NextResponse.json(
      { error: "Erro ao remover produto." },
      { status: 500 }
    );
  }
}
