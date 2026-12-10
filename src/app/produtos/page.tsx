"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  Briefcase,
  Coins,
  Filter,
  Gamepad2,
  Heart,
  Sparkles,
  Tag,
} from "lucide-react";
import { Header } from "@/app/components/layout/Header";
import { Footer } from "@/app/components/layout/Footer";
import { ProductCard } from "@/app/components/products/ProductCard";
import { useStore } from "@/context/StoreContext";

type CollectionType = "todos" | "para-voce" | "ofertas" | "principais";
type ItemTypeFilter = "todos" | "jogo" | "moeda" | "servico";
type PriceFilter = "todos" | "ate-50" | "50-150" | "acima-150";

function resolveCollection(
  pathname: string,
  param: string | null
): CollectionType {
  if (pathname === "/para-voce") return "para-voce";
  if (pathname === "/ofertas") return "ofertas";
  if (pathname === "/principais") return "principais";
  if (param === "para-voce" || param === "ofertas" || param === "principais") {
    return param;
  }
  return "todos";
}

function CatalogContent() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") ?? "";
  const initialCategory = searchParams.get("categoria") ?? "Todos";
  const initialCollection = resolveCollection(
    pathname,
    searchParams.get("colecao")
  );

  const [query, setQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [collection, setCollection] =
    useState<CollectionType>(initialCollection);
  const [itemType, setItemType] = useState<ItemTypeFilter>("todos");
  const [priceRange, setPriceRange] = useState<PriceFilter>("todos");
  const [viewCounts, setViewCounts] = useState<Record<string, number>>({});

  const {
    visibleProducts: products,
    categories,
    gameCurrencies,
    homeConfig,
  } = useStore();
  const filterCategories = ["Todos", ...categories, "Moedas", "Serviços"];

  useEffect(() => {
    setCollection(resolveCollection(pathname, searchParams.get("colecao")));
    if (searchParams.get("categoria")) {
      setSelectedCategory(searchParams.get("categoria") || "Todos");
    }
  }, [pathname, searchParams]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem("mejor_view_counts");
      if (raw) setViewCounts(JSON.parse(raw));
    } catch {
      // Ignore
    }
  }, []);

  // Unify all store items: Games + Services + Game Currency Packs
  const allItems = useMemo(() => {
    const currencyPacks = gameCurrencies.flatMap((gc) => gc.packs);
    return [...products, ...currencyPacks];
  }, [products, gameCurrencies]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = allItems.filter((p) => {
      const isCurrency = p.category === "Moedas";
      const isService =
        p.productType === "servico" || p.category === "Serviços";
      const isGame = !isCurrency && !isService;

      const matchesType =
        itemType === "todos" ||
        (itemType === "moeda" && isCurrency) ||
        (itemType === "servico" && isService) ||
        (itemType === "jogo" && isGame);

      const matchesCat =
        selectedCategory === "Todos" || p.category === selectedCategory;

      const matchesPrice =
        priceRange === "todos" ||
        (priceRange === "ate-50" && p.price <= 50) ||
        (priceRange === "50-150" && p.price > 50 && p.price <= 150) ||
        (priceRange === "acima-150" && p.price > 150);

      const matchesQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);

      return matchesType && matchesCat && matchesPrice && matchesQuery;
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
          .map(([id]) => allItems.find((p) => p.id === id)?.category)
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
  }, [allItems, query, selectedCategory, collection, itemType, priceRange, viewCounts]);

  const headerInfo: Record<
    CollectionType,
    { title: string; subtitle: string }
  > = {
    todos: {
      title: "Todos os Produtos",
      subtitle: `${filtered.length} itens encontrados (Jogos, Moedas e Serviços)`,
    },
    "para-voce": {
      title: homeConfig.forYouTitle,
      subtitle:
        "Ordenado com base nos produtos que você mais acessou e categorias relacionadas",
    },
    ofertas: {
      title: homeConfig.dealsTitle,
      subtitle: `${filtered.length} ofertas ativas ordenadas pelo maior desconto`,
    },
    principais: {
      title: homeConfig.topPicksTitle,
      subtitle: "Os produtos mais bem avaliados e destaques da loja MEJOR",
    },
  };

  return (
    <main className="flex min-h-screen flex-col bg-[#071615] text-white">
      <Header searchQuery={query} onSearchChange={setQuery} />

      <section className="mx-auto w-full max-w-[1440px] flex-1 px-4 py-8">
        <div className="mb-5">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-md bg-[#0f2927] px-4 py-2 text-sm font-bold text-white transition hover:bg-[#eab308] hover:text-[#071615]"
          >
            <ArrowLeft size={16} /> Voltar para a página inicial
          </Link>
        </div>

        <div className="grid gap-6 lg:grid-cols-[260px_1fr]">
          {/* Left Sidebar Menu */}
          <aside className="h-fit space-y-5 rounded-xl bg-[#0f2927] p-5 shadow-xl">
            <div className="flex items-center gap-2 border-b border-white/15 pb-3 text-base font-extrabold text-[#eab308]">
              <Filter size={18} /> Filtros e Menu
            </div>

            {/* Coleções */}
            <div>
              <p className="mb-2 text-xs font-bold uppercase tracking-wider text-white/85">
                Coleções
              </p>
              <div className="space-y-1">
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
                      className={`flex w-full items-center gap-2 rounded-md px-3 py-2 text-left text-xs font-bold transition ${
                        collection === tab.id
                          ? "bg-[#eab308] text-[#071615]"
                          : "bg-[#071615]/40 text-white hover:bg-[#071615]"
                      }`}
                    >
                      {Icon && <Icon size={14} />}
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Tipo de Produto */}
            <div className="border-t border-white/15 pt-4">
              <p className="mb-2 text-xs font-bold uppercase tracking-wider text-white/85">
                Tipo de Produto
              </p>
              <div className="space-y-1">
                {[
                  { id: "todos", label: "Todos os tipos", icon: null },
                  { id: "jogo", label: "Jogos", icon: Gamepad2 },
                  { id: "moeda", label: "Moedas & Gift Cards", icon: Coins },
                  { id: "servico", label: "Serviços & Assinaturas", icon: Briefcase },
                ].map((t) => {
                  const Icon = t.icon;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setItemType(t.id as ItemTypeFilter)}
                      className={`flex w-full items-center gap-2 rounded-md px-3 py-2 text-left text-xs font-bold transition ${
                        itemType === t.id
                          ? "bg-[#eab308] text-[#071615]"
                          : "bg-[#071615]/40 text-white hover:bg-[#071615]"
                      }`}
                    >
                      {Icon && <Icon size={14} />}
                      {t.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Categorias */}
            <div className="border-t border-white/15 pt-4">
              <p className="mb-2 text-xs font-bold uppercase tracking-wider text-white/85">
                Categorias
              </p>
              <div className="flex flex-wrap gap-1.5">
                {Array.from(new Set(filterCategories)).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`rounded-md px-2.5 py-1.5 text-xs font-bold transition ${
                      selectedCategory === cat
                        ? "bg-[#eab308] text-[#071615]"
                        : "bg-[#071615] text-white/90 hover:bg-[#071615]/70"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Faixa de Preço */}
            <div className="border-t border-white/15 pt-4">
              <p className="mb-2 text-xs font-bold uppercase tracking-wider text-white/85">
                Preço
              </p>
              <div className="space-y-1">
                {[
                  { id: "todos", label: "Qualquer preço" },
                  { id: "ate-50", label: "Até R$ 50,00" },
                  { id: "50-150", label: "De R$ 50 a R$ 150" },
                  { id: "acima-150", label: "Acima de R$ 150" },
                ].map((pr) => (
                  <button
                    key={pr.id}
                    type="button"
                    onClick={() => setPriceRange(pr.id as PriceFilter)}
                    className={`block w-full rounded-md px-3 py-1.5 text-left text-xs font-bold transition ${
                      priceRange === pr.id
                        ? "bg-[#eab308] text-[#071615]"
                        : "bg-[#071615]/40 text-white hover:bg-[#071615]"
                    }`}
                  >
                    {pr.label}
                  </button>
                ))}
              </div>
            </div>
          </aside>

          {/* Main Product Grid */}
          <div>
            <div className="mb-6">
              <h1 className="text-3xl font-extrabold">
                {headerInfo[collection].title}
              </h1>
              <p className="mt-1 text-sm text-white/85">
                {headerInfo[collection].subtitle}
              </p>
            </div>

            {filtered.length === 0 ? (
              <div className="rounded-lg bg-[#0f2927] p-12 text-center text-white/80">
                Nenhum produto encontrado com os filtros atuais.
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
                {filtered.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

export default function ProductsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#071615]" />}>
      <CatalogContent />
    </Suspense>
  );
}
