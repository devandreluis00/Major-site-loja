"use client";

import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import { formatPrice, Product } from "@/lib/catalog";
import { useStore } from "@/context/StoreContext";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useStore();

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-lg bg-[#076461] shadow-md transition hover:-translate-y-1 hover:shadow-xl">
      <Link href={`/produtos/${product.slug}`} className="relative block overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="h-44 w-full object-cover transition duration-300 group-hover:scale-105 md:h-56"
        />
        {product.originalPrice && product.originalPrice > product.price && (
          <span className="absolute left-2.5 top-2.5 rounded bg-[#16a34a] px-2 py-0.5 text-xs font-bold text-white shadow">
            -{Math.round((1 - product.price / product.originalPrice) * 100)}%
          </span>
        )}
      </Link>

      <div className="flex flex-1 items-center justify-between gap-2 bg-[#076461] px-3.5 py-3">
        <Link href={`/produtos/${product.slug}`} className="min-w-0 flex-1">
          <h3 className="truncate text-sm font-bold text-white group-hover:text-[#ffbc11] md:text-base">
            {product.name}
          </h3>
          <div className="mt-0.5 flex items-center gap-2">
            {product.originalPrice && (
              <span className="text-xs text-white/55 line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}
            <span className="text-sm font-extrabold text-[#ffbc11] md:text-base">
              {formatPrice(product.price)}
            </span>
          </div>
        </Link>

        <button
          type="button"
          onClick={() => addToCart(product)}
          aria-label={`Adicionar ${product.name} ao carrinho`}
          className="grid size-9 shrink-0 place-items-center rounded-md bg-[#002c2b] text-[#ffbc11] transition hover:bg-[#ffbc11] hover:text-[#002c2b]"
        >
          <ShoppingCart size={17} />
        </button>
      </div>
    </article>
  );
}
