"use client";

import { Suspense, use, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ChevronDown,
  ChevronUp,
  Gamepad2,
  ShoppingCart,
  Star,
  Zap,
} from "lucide-react";
import { Header } from "@/app/components/layout/Header";
import { Footer } from "@/app/components/layout/Footer";
import { formatPrice } from "@/lib/catalog";
import { useStore } from "@/context/StoreContext";

function ProductDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const router = useRouter();
  const { products, addToCart } = useStore();

  const product = useMemo(
    () => products.find((p) => p.slug === slug || p.id === slug),
    [products, slug]
  );

  const [activeImage, setActiveImage] = useState(0);
  const [openRelated, setOpenRelated] = useState(true);
  const [openDetails, setOpenDetails] = useState(false);
  const [openRequirements, setOpenRequirements] = useState(false);
  const [openReviews, setOpenReviews] = useState(false);

  if (!product) {
    return (
      <main className="flex min-h-screen flex-col bg-[#002c2b] text-white">
        <Header />
        <section className="mx-auto flex max-w-2xl flex-1 flex-col items-center justify-center px-4 py-20 text-center">
          <h1 className="text-3xl font-bold">Jogo não encontrado</h1>
          <p className="mt-3 text-white/75">
            O produto que você está procurando não existe ou foi removido.
          </p>
          <Link
            href="/produtos"
            className="mt-6 rounded-md bg-[#ffbc11] px-6 py-3 font-bold text-[#002c2b]"
          >
            Voltar ao catálogo
          </Link>
        </section>
        <Footer />
      </main>
    );
  }

  const gallery =
    product.gallery && product.gallery.length > 0
      ? product.gallery
      : [product.image];

  const related =
    product.relatedIds && product.relatedIds.length > 0
      ? products.filter((p) => product.relatedIds?.includes(p.id))
      : products.filter((p) => p.id !== product.id).slice(0, 6);

  const handleBuyNow = () => {
    addToCart(product);
    router.push("/carrinho");
  };

  return (
    <main className="flex min-h-screen flex-col bg-[#002c2b] text-white">
      <Header />

      <section className="mx-auto w-full max-w-[1280px] flex-1 px-4 py-8">
        {/* Top 2-column grid matching reference */}
        <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr]">
          {/* Left column: Image carousel + description box */}
          <div className="flex flex-col gap-4">
            <div className="overflow-hidden rounded-md bg-black/30 shadow-xl">
              <img
                src={gallery[activeImage % gallery.length]}
                alt={product.name}
                className="h-[280px] w-full object-cover sm:h-[340px]"
              />
            </div>

            {/* Carousel indicator dots */}
            <div className="flex justify-center gap-2">
              {gallery.map((img, idx) => (
                <button
                  key={img + idx}
                  type="button"
                  onClick={() => setActiveImage(idx)}
                  aria-label={`Ver imagem ${idx + 1}`}
                  className={`size-3 rounded-full transition ${
                    idx === activeImage
                      ? "bg-[#e85d24] ring-2 ring-[#ffbc11]/50"
                      : "bg-white/35 hover:bg-white/60"
                  }`}
                />
              ))}
            </div>

            {/* Description card with teal-to-gold gradient */}
            <div className="flex flex-1 items-center justify-center rounded-sm border border-white/25 bg-gradient-to-r from-[#076461] via-[#2b7454] to-[#b59c2e] p-6 text-center shadow-lg">
              <p className="text-sm font-semibold leading-relaxed text-white sm:text-base">
                {product.description}
              </p>
            </div>
          </div>

          {/* Right column: Purchase box + Age rating & Regions */}
          <div className="flex flex-col gap-4">
            <div className="flex flex-col items-center justify-center rounded-sm bg-[#0a837f] px-6 py-7 text-center shadow-xl">
              <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                {product.name}
              </h1>

              {product.originalPrice && (
                <p className="mt-3 text-base font-medium text-white/80 line-through">
                  {formatPrice(product.originalPrice)}
                </p>
              )}

              <p className="mt-1 text-4xl font-extrabold text-[#ffbc11]">
                {formatPrice(product.price)}
              </p>

              <div className="mt-5 grid w-full max-w-md grid-cols-1 gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => addToCart(product)}
                  className="flex h-11 items-center justify-center gap-2 rounded-md bg-[#ffbc11] px-4 text-sm font-bold text-[#002c2b] shadow transition hover:brightness-110"
                >
                  <ShoppingCart size={17} />
                  Adicionar ao Carrinho
                </button>

                <button
                  type="button"
                  onClick={handleBuyNow}
                  className="flex h-11 items-center justify-center gap-2 rounded-md bg-[#169b2f] px-4 text-sm font-bold text-white shadow transition hover:bg-[#19b336]"
                >
                  <Zap size={17} />
                  Comprar Agora
                </button>
              </div>

              {/* Platform badge */}
              <div className="mt-6 flex items-center gap-3 rounded-sm border border-white/30 bg-gradient-to-r from-[#076461] via-[#2b7454] to-[#b59c2e] px-5 py-2.5 shadow">
                <div className="grid size-9 place-items-center rounded-full bg-white text-[#002c2b]">
                  <Gamepad2 size={20} />
                </div>
                <div className="text-left leading-tight">
                  <p className="text-sm font-extrabold text-white">
                    {product.platform.split(" ")[0]}
                  </p>
                  <p className="text-xs font-semibold text-white/90">
                    {product.platform.split(" ").slice(1).join(" ") || "PC Digital"}
                  </p>
                </div>
              </div>
            </div>

            {/* Info cards row: Age Rating + Regions */}
            <div className="grid gap-4 sm:grid-cols-[1.25fr_1fr]">
              <div className="rounded-sm border border-white/25 bg-gradient-to-r from-[#076461] via-[#2b7454] to-[#b59c2e] p-4 shadow">
                <p className="text-xs font-bold text-white">
                  {product.ageRating.label}
                </p>
                <div className="mt-2.5 flex items-center gap-3">
                  <span
                    className="grid size-10 shrink-0 place-items-center rounded text-lg font-extrabold text-white shadow"
                    style={{ backgroundColor: product.ageRating.color }}
                  >
                    {product.ageRating.age}
                  </span>
                  <p className="text-xs font-semibold text-white">
                    {product.ageRating.description}
                  </p>
                </div>
                <p className="mt-2 text-[10px] text-white/75">
                  Classificação etária: Coordenação de Classificação Indicativa
                </p>
              </div>

              <div className="flex flex-col justify-center rounded-sm border border-white/25 bg-gradient-to-r from-[#076461] via-[#2b7454] to-[#b59c2e] p-4 text-center shadow">
                <p className="text-xs font-bold text-white">
                  Regiões Disponíveis
                </p>
                <p className="mt-2 text-xs font-medium leading-relaxed text-white/95">
                  {product.regions}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Produtos Relacionados */}
        <div className="mt-8">
          <button
            type="button"
            onClick={() => setOpenRelated((v) => !v)}
            className="flex w-full items-center justify-between rounded-sm bg-[#076461] px-5 py-2.5 text-left font-bold text-[#ffbc11] transition hover:bg-[#0a837f]"
          >
            <span>Produtos Relacionados</span>
            {openRelated ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
          </button>

          {openRelated && (
            <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
              {related.map((item) => (
                <Link
                  key={item.id}
                  href={`/produtos/${item.slug}`}
                  className="group flex flex-col items-center text-center"
                >
                  <div className="w-full overflow-hidden rounded-sm bg-[#076461]">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-24 w-full object-cover transition duration-300 group-hover:scale-105"
                    />
                  </div>
                  <p className="mt-2 line-clamp-1 text-xs font-bold text-white group-hover:text-[#ffbc11]">
                    {item.name}
                  </p>
                  <p className="text-xs font-extrabold text-white/90">
                    {formatPrice(item.price)}
                  </p>
                  <div className="mt-1 flex gap-0.5 text-white/85">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        size={11}
                        className={
                          i < item.rating
                            ? "fill-[#ffbc11] text-[#ffbc11]"
                            : "text-white/30"
                        }
                      />
                    ))}
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* Accordions: Detalhes técnicos, Requisitos de Sistema, Avaliações */}
        <div className="mt-6 space-y-3">
          {/* Detalhes técnicos */}
          <div className="overflow-hidden rounded-sm bg-[#076461]">
            <button
              type="button"
              onClick={() => setOpenDetails((v) => !v)}
              className="flex w-full items-center justify-between px-5 py-2.5 text-left font-bold text-[#ffbc11] transition hover:bg-[#0a837f]"
            >
              <span>Detalhes técnicos</span>
              {openDetails ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
            </button>
            {openDetails && (
              <div className="grid gap-3 border-t border-white/10 bg-[#002c2b]/50 p-5 text-sm sm:grid-cols-2 md:grid-cols-3">
                <div>
                  <span className="text-white/60">Desenvolvedor:</span>
                  <p className="font-semibold">{product.technicalDetails.developer}</p>
                </div>
                <div>
                  <span className="text-white/60">Publicadora:</span>
                  <p className="font-semibold">{product.technicalDetails.publisher}</p>
                </div>
                <div>
                  <span className="text-white/60">Lançamento:</span>
                  <p className="font-semibold">{product.technicalDetails.releaseDate}</p>
                </div>
                <div>
                  <span className="text-white/60">Gênero:</span>
                  <p className="font-semibold">{product.technicalDetails.genre}</p>
                </div>
                <div className="sm:col-span-2">
                  <span className="text-white/60">Idiomas:</span>
                  <p className="font-semibold">{product.technicalDetails.languages}</p>
                </div>
              </div>
            )}
          </div>

          {/* Requisitos de Sistema */}
          <div className="overflow-hidden rounded-sm bg-[#076461]">
            <button
              type="button"
              onClick={() => setOpenRequirements((v) => !v)}
              className="flex w-full items-center justify-between px-5 py-2.5 text-left font-bold text-[#ffbc11] transition hover:bg-[#0a837f]"
            >
              <span>Requisitos de Sistema</span>
              {openRequirements ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
            </button>
            {openRequirements && (
              <div className="grid gap-6 border-t border-white/10 bg-[#002c2b]/50 p-5 text-sm md:grid-cols-2">
                <div>
                  <h3 className="mb-2 font-bold text-[#ffbc11]">Mínimos</h3>
                  <ul className="space-y-1 text-white/85">
                    {product.systemRequirements.minimum.map((req) => (
                      <li key={req}>• {req}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="mb-2 font-bold text-[#ffbc11]">Recomendados</h3>
                  <ul className="space-y-1 text-white/85">
                    {product.systemRequirements.recommended.map((req) => (
                      <li key={req}>• {req}</li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>

          {/* Avaliações de clientes */}
          <div className="overflow-hidden rounded-sm bg-[#076461]">
            <button
              type="button"
              onClick={() => setOpenReviews((v) => !v)}
              className="flex w-full items-center justify-between px-5 py-2.5 text-left font-bold text-[#ffbc11] transition hover:bg-[#0a837f]"
            >
              <span>Avaliações de clientes ({product.reviews.length})</span>
              {openReviews ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
            </button>
            {openReviews && (
              <div className="space-y-4 border-t border-white/10 bg-[#002c2b]/50 p-5 text-sm">
                {product.reviews.length === 0 ? (
                  <p className="text-white/70">
                    Ainda não há avaliações para este jogo. Seja o primeiro a avaliar após a compra!
                  </p>
                ) : (
                  product.reviews.map((rev) => (
                    <div
                      key={rev.id}
                      className="rounded-md bg-[#076461]/70 p-4"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-white">{rev.author}</span>
                        <span className="text-xs text-white/60">{rev.date}</span>
                      </div>
                      <div className="mt-1 flex gap-0.5">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            size={13}
                            className={
                              i < rev.rating
                                ? "fill-[#ffbc11] text-[#ffbc11]"
                                : "text-white/30"
                            }
                          />
                        ))}
                      </div>
                      <p className="mt-2 text-white/90">{rev.comment}</p>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

export default function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#002c2b]" />}>
      <ProductDetailContent params={params} />
    </Suspense>
  );
}
