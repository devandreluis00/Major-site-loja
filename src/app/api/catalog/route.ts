import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import {
  GAME_CURRENCIES,
  INITIAL_CATEGORIES,
  INITIAL_PRODUCTS,
} from "@/lib/catalog";

async function ensureSeeded() {
  const [catCount, prodCount, currCount] = await Promise.all([
    prisma.category.count(),
    prisma.product.count(),
    prisma.gameCurrency.count(),
  ]);

  if (catCount === 0) {
    await prisma.category.createMany({
      data: INITIAL_CATEGORIES.map((name) => ({ name })),
      skipDuplicates: true,
    });
  }

  if (prodCount === 0) {
    for (const p of INITIAL_PRODUCTS) {
      await prisma.product.upsert({
        where: { slug: p.slug },
        update: {},
        create: {
          id: p.id,
          slug: p.slug,
          name: p.name,
          productType: p.productType ?? "jogo",
          category: p.category,
          price: p.price,
          originalPrice: p.originalPrice ?? null,
          image: p.image,
          gallery: p.gallery ?? [p.image],
          description: p.description,
          platform: p.platform,
          ageRating: p.ageRating,
          regions: p.regions,
          rating: p.rating,
          featured: Boolean(p.featured),
          relatedIds: p.relatedIds ?? [],
          technicalDetails: JSON.parse(JSON.stringify(p.technicalDetails)),
          systemRequirements: JSON.parse(JSON.stringify(p.systemRequirements)),
          reviews: JSON.parse(JSON.stringify(p.reviews ?? [])),
        },
      });
    }
  }

  if (currCount === 0) {
    for (const gc of GAME_CURRENCIES) {
      await prisma.gameCurrency.upsert({
        where: { slug: gc.slug },
        update: {},
        create: {
          slug: gc.slug,
          gameName: gc.gameName,
          currencyName: gc.currencyName,
          logo: gc.logo,
          banner: gc.banner,
          packs: {
            create: gc.packs.map((pack) => ({
              slug: pack.slug,
              name: pack.name,
              price: pack.price,
              image: pack.image,
            })),
          },
        },
      });
    }
  }
}

export async function GET() {
  try {
    await ensureSeeded();

    const [categories, products, currencies] = await Promise.all([
      prisma.category.findMany({ orderBy: { createdAt: "asc" } }),
      prisma.product.findMany({ orderBy: { createdAt: "desc" } }),
      prisma.gameCurrency.findMany({
        orderBy: { createdAt: "asc" },
        include: { packs: true },
      }),
    ]);

    return NextResponse.json({
      categories: categories.map((c) => c.name),
      products: products.map((p) => ({
        id: p.id,
        slug: p.slug,
        name: p.name,
        productType: p.productType === "servico" ? "servico" : "jogo",
        category: p.category,
        price: p.price,
        originalPrice: p.originalPrice ?? undefined,
        image: p.image,
        gallery: Array.isArray(p.gallery) ? p.gallery : [p.image],
        description: p.description,
        platform: p.platform,
        ageRating: p.ageRating,
        regions: p.regions,
        rating: p.rating,
        featured: p.featured,
        relatedIds: Array.isArray(p.relatedIds) ? p.relatedIds : [],
        technicalDetails: p.technicalDetails,
        systemRequirements: p.systemRequirements,
        reviews: Array.isArray(p.reviews) ? p.reviews : [],
      })),
      gameCurrencies: currencies.map((gc) => ({
        slug: gc.slug,
        gameName: gc.gameName,
        currencyName: gc.currencyName,
        logo: gc.logo,
        banner: gc.banner,
        packs: gc.packs.map((pack) => ({
          id: pack.id,
          slug: pack.slug,
          name: pack.name,
          category: "Moedas",
          price: pack.price,
          image: pack.image,
          description: `Pacote digital de ${pack.name} para ${gc.gameName} com entrega imediata.`,
          platform: `${gc.gameName} / Digital`,
          ageRating: {
            label: "Classificação Indicativa: LIVRE",
            age: "L",
            color: "#16a34a",
            description: "Código digital",
          },
          regions: "Brasil",
          rating: 5,
          technicalDetails: {
            developer: gc.gameName,
            publisher: gc.gameName,
            releaseDate: "2026",
            genre: "Moeda Virtual",
            languages: "Português (BR)",
          },
          systemRequirements: {
            minimum: [`Conta ${gc.gameName} ativa`],
            recommended: [`Conta ${gc.gameName} ativa`],
          },
          reviews: [],
        })),
      })),
    });
  } catch (error) {
    console.error("GET /api/catalog error:", error);
    return NextResponse.json(
      { error: "Erro ao carregar catálogo." },
      { status: 500 }
    );
  }
}
