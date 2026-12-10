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
      className="my-6 flex flex-col items-center justify-between gap-3 rounded-lg border border-white/10 bg-[#076461]/55 px-4 py-3 text-center backdrop-blur-sm sm:flex-row sm:text-left"
    >
      <div className="flex items-center gap-3">
        <span className="hidden size-9 shrink-0 place-items-center rounded-md bg-[#002c2b] text-[#ffbc11] sm:grid">
          <Sparkles size={17} />
        </span>
        <div>
          <div className="flex items-center justify-center gap-2 sm:justify-start">
            <span className="rounded bg-[#002c2b] px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white/60">
              Anúncio
            </span>
            <p className="text-xs font-bold text-white sm:text-sm">{title}</p>
          </div>
          <p className="mt-0.5 text-[11px] text-white/70">{subtitle}</p>
        </div>
      </div>

      <Link
        href={href}
        className="shrink-0 rounded-md bg-[#002c2b] px-3.5 py-2 text-xs font-bold text-[#ffbc11] transition hover:bg-[#ffbc11] hover:text-[#002c2b]"
      >
        {ctaLabel}
      </Link>
    </aside>
  );
}
