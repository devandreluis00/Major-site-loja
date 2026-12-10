import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";

export async function POST(request: Request) {
  try {
    const admin = await requireAdmin();
    if (!admin) {
      return NextResponse.json(
        { error: "Acesso negado. Apenas administradores." },
        { status: 403 }
      );
    }

    const body = await request.json();
    const created = await prisma.product.create({
      data: {
        slug: String(body.slug),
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
        ageRating: body.ageRating ?? {
          label: "Classificação Indicativa: 12 ANOS",
          age: "12",
          color: "#eab308",
          description: "Violência fantasiosa",
        },
        regions: String(body.regions || "Brasil, América Latina."),
        rating: Number(body.rating ?? 5),
        featured: Boolean(body.featured),
        relatedIds: body.relatedIds ?? [],
        technicalDetails: body.technicalDetails ?? {},
        systemRequirements: body.systemRequirements ?? {
          minimum: [],
          recommended: [],
        },
        reviews: body.reviews ?? [],
      },
    });

    return NextResponse.json({
      product: {
        ...created,
        originalPrice: created.originalPrice ?? undefined,
      },
    });
  } catch (error) {
    console.error("POST /api/admin/products error:", error);
    return NextResponse.json(
      { error: "Erro ao cadastrar produto." },
      { status: 500 }
    );
  }
}
