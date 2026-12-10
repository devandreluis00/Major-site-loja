"use client";

import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import { Product } from "@/lib/catalog";
import { useStore } from "@/context/StoreContext";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart, formatStorePrice } = useStore();

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-lg bg-[#0f2927] shadow-md transition hover:-translate-y-1 hover:shadow-xl">
      <Link href={`/produtos/${product.slug}`} className="relative block overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="h-32 w-full object-cover transition duration-300 group-hover:scale-105 sm:h-44 md:h-56"
        />
        {product.originalPrice && product.originalPrice > product.price && (
          <span className="absolute left-2 top-2 rounded bg-[#16a34a] px-1.5 py-0.5 text-[10px] font-bold text-white shadow sm:left-2.5 sm:top-2.5 sm:px-2 sm:text-xs">
            -{Math.round((1 - product.price / product.originalPrice) * 100)}%
          </span>
        )}
      </Link>

      <div className="flex flex-1 items-center justify-between gap-2 bg-[#0f2927] px-2.5 py-2.5 sm:px-3.5 sm:py-3">
        <Link href={`/produtos/${product.slug}`} className="min-w-0 flex-1">
          <h3 className="truncate text-xs font-bold text-white group-hover:text-[#eab308] sm:text-sm md:text-base">
            {product.name}
          </h3>
          <div className="mt-0.5 flex flex-wrap items-center gap-1.5 sm:gap-2">
            {product.originalPrice && (
              <span className="text-[10px] text-white/55 line-through sm:text-xs">
                {formatStorePrice(product.originalPrice)}
              </span>
            )}
            <span className="text-xs font-extrabold text-[#eab308] sm:text-sm md:text-base">
              {formatStorePrice(product.price)}
            </span>
          </div>
        </Link>

        <button
          type="button"
          onClick={() => addToCart(product)}
          aria-label={`Adicionar ${product.name} ao carrinho`}
          className="grid size-8 shrink-0 place-items-center rounded-md bg-[#071615] text-[#eab308] transition hover:bg-[#eab308] hover:text-[#071615] sm:size-9"
        >
          <ShoppingCart size={15} className="sm:size-[17px]" />
        </button>
      </div>
    </article>
  );
}
