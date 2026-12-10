"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, ShoppingCart } from "lucide-react";
import { Product } from "@/lib/catalog";
import { useStore } from "@/context/StoreContext";

interface HeroCarouselProps {
  items: Product[];
}

export function HeroCarousel({ items }: HeroCarouselProps) {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const { addToCart, formatStorePrice, t } = useStore();

  const slides = items.length > 0 ? items : [];

  useEffect(() => {
    if (slides.length <= 1 || paused) return;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length, paused]);

  if (slides.length === 0) return null;

  const active = slides[current % slides.length];

  const prevSlide = () =>
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  const nextSlide = () => setCurrent((prev) => (prev + 1) % slides.length);

  return (
    <section
      className="border-b border-white/10 bg-[#0f2927] px-4 py-6 xl:px-10"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="mx-auto max-w-[1760px]">
        <div className="relative h-[300px] overflow-hidden rounded-xl bg-[#071615] shadow-2xl sm:h-[400px] md:h-[560px]">
          {slides.map((slide, index) => (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-opacity duration-500 ${
                index === current ? "opacity-100" : "pointer-events-none opacity-0"
              }`}
            >
              <img
                src={slide.image}
                alt={slide.name}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#071615] via-[#071615]/35 to-transparent" />
            </div>
          ))}

          <button
            type="button"
            onClick={prevSlide}
            aria-label="Slide anterior"
            className="absolute left-3 top-1/2 z-10 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-[#071615]/75 text-white backdrop-blur-sm transition hover:bg-[#eab308] hover:text-[#071615]"
          >
            <ChevronLeft size={24} />
          </button>

          <button
            type="button"
            onClick={nextSlide}
            aria-label="Próximo slide"
            className="absolute right-3 top-1/2 z-10 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-[#071615]/75 text-white backdrop-blur-sm transition hover:bg-[#eab308] hover:text-[#071615]"
          >
            <ChevronRight size={24} />
          </button>

          <div className="absolute inset-x-0 bottom-0 z-10 flex flex-col items-center justify-between gap-3 bg-[#071615]/85 p-3.5 backdrop-blur-sm sm:gap-4 sm:p-5 md:flex-row md:px-8">
            <div className="text-center md:text-left">
              <span className="inline-block rounded-full bg-[#eab308]/20 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#eab308] sm:px-3 sm:text-xs">
                Destaque • {active.category}
              </span>
              <h1 className="mt-1 text-lg font-extrabold sm:text-2xl md:text-3xl">
                {active.name}
              </h1>
              <p className="mt-1 hidden max-w-xl text-sm text-white/80 md:line-clamp-2 md:block">
                {active.description}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
              <div className="text-right">
                {active.originalPrice && (
                  <p className="text-[11px] text-white/80 line-through sm:text-xs">
                    {formatStorePrice(active.originalPrice)}
                  </p>
                )}
                <p className="text-lg font-extrabold text-[#eab308] sm:text-2xl">
                  {formatStorePrice(active.price)}
                </p>
              </div>
              <button
                type="button"
                onClick={() => addToCart(active)}
                className="flex h-9 items-center gap-1.5 rounded-md bg-[#eab308] px-3 text-xs font-bold text-[#071615] transition hover:brightness-110 sm:h-11 sm:gap-2 sm:px-4 sm:text-sm"
              >
                <ShoppingCart size={15} />
                {t.addToCart}
              </button>
              <Link
                href={`/produtos/${active.slug}`}
                className="flex h-9 items-center rounded-md border border-white/30 bg-[#0f2927] px-3 text-xs font-bold text-white transition hover:border-[#eab308] hover:text-[#eab308] sm:h-11 sm:px-4 sm:text-sm"
              >
                {t.viewDetails}
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-4 flex justify-center gap-2.5">
          {slides.map((slide, index) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => setCurrent(index)}
              aria-label={`Ir para ${slide.name}`}
              className={`h-2.5 rounded-full transition-all ${
                index === current
                  ? "w-8 bg-[#eab308]"
                  : "w-2.5 bg-white/40 hover:bg-white/70"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
