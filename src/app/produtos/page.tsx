"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Heart, Sparkles, Tag } from "lucide-react";
import { Header } from "@/app/components/layout/Header";
import { Footer } from "@/app/components/layout/Footer";
import { ProductCard } from "@/app/components/products/ProductCard";
import { useStore } from "@/context/StoreContext";

type CollectionType = "todos" | "para-voce" | "ofertas" | "principais";

function CatalogContent() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") ?? "";
  const initialCategory = searchParams.get("categoria") ?? "Todos";
  const initialCollection = (searchParams.get("colecao") ??
    "todos") as CollectionType;

  const [query, setQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [collection, setCollection] =
    useState<CollectionType>(initialCollection);
  const [viewCounts, setViewCounts] = useState<Record<string, number>>({});

  const { products, categories, homeConfig } = useStore();
  const filterCategories = ["Todos", ...categories];

  useEffect(() => {
    setCollection(
      (searchParams.get("colecao") as CollectionType) || "todos"
    );
    if (searchParams.get("categoria")) {
      setSelectedCategory(searchParams.get("categoria") || "Todos");
    }
  }, [searchParams]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem("mejor_view_counts");
      if (raw) setViewCounts(JSON.parse(raw));
    } catch {
      // Ignore
    }
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = products.filter((p) => {
      const matchesCat =
        selectedCategory === "Todos" || p.category === selectedCategory;
      const matchesQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });

    if (collection === "ofertas") {
      list = list
        .filter((p) => p.originalPrice && p.originalPrice > p.price)
        .sort((a, b) => {
          const discA = a.originalPrice ? 1 - a.price / a.originalPrice : 0;
          const discB = b.originalPrice ? 1 - b.price / b.originalPrice : 0;
          return discB - discA;
        });
    } else if (collection === "principais") {
      list = list
        .filter((p) => p.rating >= 5 || p.featured)
        .sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)));
    } else if (collection === "para-voce") {
      const topCategories = new Set(
        Object.entries(viewCounts)
          .sort((a, b) => b[1] - a[1])
          .map(([id]) => products.find((p) => p.id === id)?.category)
          .filter(Boolean)
      );
      list = [...list].sort((a, b) => {
        const scoreA =
          (viewCounts[a.id] ?? 0) * 10 + (topCategories.has(a.category) ? 5 : 0);
        const scoreB =
          (viewCounts[b.id] ?? 0) * 10 + (topCategories.has(b.category) ? 5 : 0);
        return scoreB - scoreA;
      });
    }

    return list;
  }, [products, query, selectedCategory, collection, viewCounts]);

  const headerInfo: Record<
    CollectionType,
    { title: string; subtitle: string }
  > = {
    todos: {
      title: "Catálogo de Jogos",
      subtitle: `${filtered.length} jogos disponíveis com entrega digital imediata`,
    },
    "para-voce": {
      title: homeConfig.forYouTitle,
      subtitle:
        "Ordenado com base nos jogos que você mais acessou e categorias relacionadas",
    },
    ofertas: {
      title: homeConfig.dealsTitle,
      subtitle: `${filtered.length} ofertas ativas ordenadas pelo maior desconto`,
    },
    principais: {
      title: homeConfig.topPicksTitle,
      subtitle: "Os jogos mais bem avaliados e destaques da loja MEJOR",
    },
  };

  return (
    <main className="flex min-h-screen flex-col bg-[#002c2b] text-white">
      <Header searchQuery={query} onSearchChange={setQuery} />

      <section className="mx-auto w-full max-w-[1440px] flex-1 px-4 py-10">
        {/* Special Collection Tabs */}
        <div className="mb-6 flex flex-wrap gap-2 border-b border-white/15 pb-4">
          {[
            { id: "todos", label: "Todos os Produtos", icon: null },
            { id: "para-voce", label: homeConfig.forYouTitle, icon: Heart },
            { id: "ofertas", label: homeConfig.dealsTitle, icon: Tag },
            { id: "principais", label: homeConfig.topPicksTitle, icon: Sparkles },
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setCollection(tab.id as CollectionType)}
                className={`flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-extrabold transition sm:text-sm ${
                  collection === tab.id
                    ? "bg-[#ffbc11] text-[#002c2b] shadow"
                    : "bg-[#076461] text-white hover:bg-[#0a837f]"
                }`}
              >
                {Icon && <Icon size={15} />}
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div>
            <h1 className="text-3xl font-extrabold">
              {headerInfo[collection].title}
            </h1>
            <p className="mt-1 text-sm text-white/70">
              {headerInfo[collection].subtitle}
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {filterCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-md px-4 py-2 text-sm font-bold transition ${
                  selectedCategory === cat
                    ? "bg-[#ffbc11] text-[#002c2b]"
                    : "bg-[#076461] text-white hover:bg-[#0a837f]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-lg bg-[#076461] p-12 text-center text-white/80">
            Nenhum jogo encontrado com os filtros atuais.
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-4">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>

      <Footer />
    </main>
  );
}

export default function ProductsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#002c2b]" />}>
      <CatalogContent />
    </Suspense>
  );
}
