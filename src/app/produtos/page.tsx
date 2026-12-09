"use client";

import { Suspense, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Header } from "@/app/components/layout/Header";
import { Footer } from "@/app/components/layout/Footer";
import { ProductCard } from "@/app/components/products/ProductCard";
import { useStore } from "@/context/StoreContext";

function CatalogContent() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") ?? "";
  const initialCategory = searchParams.get("categoria") ?? "Todos";

  const [query, setQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const { products, categories } = useStore();
  const filterCategories = ["Todos", ...categories];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((p) => {
      const matchesCat =
        selectedCategory === "Todos" || p.category === selectedCategory;
      const matchesQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [products, query, selectedCategory]);

  return (
    <main className="flex min-h-screen flex-col bg-[#002c2b] text-white">
      <Header searchQuery={query} onSearchChange={setQuery} />

      <section className="mx-auto w-full max-w-[1440px] flex-1 px-4 py-10">
        <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div>
            <h1 className="text-3xl font-extrabold">Catálogo de Jogos</h1>
            <p className="mt-1 text-sm text-white/70">
              {filtered.length} jogos disponíveis com entrega digital imediata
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
