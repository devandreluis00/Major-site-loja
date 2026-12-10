"use client";

import Link from "next/link";
import { Sparkles } from "lucide-react";

interface AdBannerProps {
  title?: string;
  subtitle?: string;
  ctaLabel?: string;
  href?: string;
}

export function AdBanner({
  title = "Use o cupom MEJOR10 e ganhe 10% OFF na sua primeira compra",
  subtitle = "Válido para jogos Steam, V-Bucks, Robux e gift cards selecionados.",
  ctaLabel = "Aproveitar oferta",
  href = "/produtos",
}: AdBannerProps) {
  return (
    <aside
      aria-label="Anúncio patrocinado"
      className="my-6 flex flex-col items-center justify-between gap-3 rounded-lg border border-white/10 bg-[#0f2927]/55 px-4 py-3 text-center backdrop-blur-sm sm:flex-row sm:text-left"
    >
      <div className="flex items-center gap-3">
        <span className="hidden size-9 shrink-0 place-items-center rounded-md bg-[#071615] text-[#eab308] sm:grid">
          <Sparkles size={17} />
        </span>
        <div>
          <div className="flex items-center justify-center gap-2 sm:justify-start">
            <span className="rounded bg-[#071615] px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white/80">
              Anúncio
            </span>
            <p className="text-xs font-bold text-white sm:text-sm">{title}</p>
          </div>
          <p className="mt-0.5 text-[11px] text-white/85">{subtitle}</p>
        </div>
      </div>

      <Link
        href={href}
        className="shrink-0 rounded-md bg-[#071615] px-3.5 py-2 text-xs font-bold text-[#eab308] transition hover:bg-[#eab308] hover:text-[#071615]"
      >
        {ctaLabel}
      </Link>
    </aside>
  );
}
