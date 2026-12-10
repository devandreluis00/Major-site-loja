"use client";

import { Suspense, use, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import {
  ArrowLeft,
  ChevronDown,
  ChevronUp,
  Gamepad2,
  ShoppingCart,
  Star,
  Zap,
} from "lucide-react";
import { Header } from "@/app/components/layout/Header";
import { Footer } from "@/app/components/layout/Footer";
import { PlatformBadges } from "@/app/components/products/PlatformBadges";
import { formatPrice, ProductReview } from "@/lib/catalog";
import { useStore } from "@/context/StoreContext";

function ProductDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const router = useRouter();
  const { products, addToCart, formatStorePrice, t } = useStore();

  const product = useMemo(
    () => products.find((p) => p.slug === slug || p.id === slug),
    [products, slug]
  );

  useEffect(() => {
    if (!product) return;
    try {
      const raw = localStorage.getItem("mejor_recently_viewed");
      const list: string[] = raw ? JSON.parse(raw) : [];
      const updated = [
        product.id,
        ...list.filter((id) => id !== product.id),
      ].slice(0, 8);
      localStorage.setItem("mejor_recently_viewed", JSON.stringify(updated));

      const rawCounts = localStorage.getItem("mejor_view_counts");
      const counts: Record<string, number> = rawCounts ? JSON.parse(rawCounts) : {};
      counts[product.id] = (counts[product.id] ?? 0) + 1;
      localStorage.setItem("mejor_view_counts", JSON.stringify(counts));
    } catch {
      // Ignore storage errors
    }
  }, [product]);

  const [activeImage, setActiveImage] = useState(0);
  const [openRelated, setOpenRelated] = useState(true);
  const [openDetails, setOpenDetails] = useState(false);
  const [openRequirements, setOpenRequirements] = useState(false);
  const [openReviews, setOpenReviews] = useState(false);

  const [reviews, setReviews] = useState<ProductReview[]>([]);
  const [reviewRating, setReviewRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [reviewComment, setReviewComment] = useState("");
  const [submittingReview, setSubmittingReview] = useState(false);

  useEffect(() => {
    if (product) {
      setReviews(product.reviews ?? []);
    }
  }, [product]);

  if (!product) {
    return (
      <main className="flex min-h-screen flex-col bg-[#071615] text-white">
        <Header />
        <section className="mx-auto flex max-w-2xl flex-1 flex-col items-center justify-center px-4 py-20 text-center">
          <h1 className="text-3xl font-bold">Jogo não encontrado</h1>
          <p className="mt-3 text-white/90">
            O produto que você está procurando não existe ou foi removido.
          </p>
          <Link
            href="/produtos"
            className="mt-6 rounded-md bg-[#eab308] px-6 py-3 font-bold text-[#071615]"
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

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = reviewComment.trim();
    if (!trimmed) {
      toast.error("Escreva um comentário antes de enviar.");
      return;
    }

    setSubmittingReview(true);
    try {
      const res = await fetch(`/api/products/${product.slug}/reviews`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          rating: reviewRating,
          comment: trimmed,
        }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        toast.error(data.error || "Não foi possível enviar sua avaliação.");
        return;
      }

      if (Array.isArray(data.reviews)) {
        setReviews(data.reviews);
      } else if (data.review) {
        setReviews((prev) => [...prev, data.review]);
      }

      setReviewComment("");
      setReviewRating(5);
      toast.success("Avaliação enviada com sucesso!");
    } catch {
      toast.error("Erro de conexão ao enviar avaliação.");
    } finally {
      setSubmittingReview(false);
    }
  };

  return (
    <main className="flex min-h-screen flex-col bg-[#071615] text-white">
      <Header />

      <section className="mx-auto w-full max-w-[1280px] flex-1 px-4 py-8">
        <div className="mb-5">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-md bg-[#0f2927] px-4 py-2 text-sm font-bold text-white transition hover:bg-[#eab308] hover:text-[#071615]"
          >
            <ArrowLeft size={16} /> {t.backHome}
          </Link>
        </div>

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
                      ? "bg-[#e85d24] ring-2 ring-[#eab308]/50"
                      : "bg-white/35 hover:bg-white/60"
                  }`}
                />
              ))}
            </div>

            {/* Description card with teal-to-gold gradient */}
            <div className="flex flex-1 items-center justify-center rounded-sm border border-white/25 bg-gradient-to-r from-[#0f2927] via-[#2b7454] to-[#b59c2e] p-6 text-center shadow-lg">
              <p className="text-sm font-semibold leading-relaxed text-white sm:text-base">
                {product.description}
              </p>
            </div>
          </div>

          {/* Right column: Purchase box + Age rating & Regions */}
          <div className="flex flex-col gap-4">
            <div className="flex flex-col items-center justify-center rounded-sm bg-[#0d3b37] px-6 py-7 text-center shadow-xl">
              <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                {product.name}
              </h1>

              {product.originalPrice && (
                <p className="mt-3 text-base font-medium text-white/80 line-through">
                  {formatStorePrice(product.originalPrice)}
                </p>
              )}

              <p className="mt-1 text-4xl font-extrabold text-[#eab308]">
                {formatStorePrice(product.price)}
              </p>

              <div className="mt-5 grid w-full max-w-md grid-cols-1 gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => addToCart(product)}
                  className="flex h-11 items-center justify-center gap-2 rounded-md bg-[#eab308] px-4 text-sm font-bold text-[#071615] shadow transition hover:brightness-110"
                >
                  <ShoppingCart size={17} />
                  {t.addToCart}
                </button>

                <button
                  type="button"
                  onClick={handleBuyNow}
                  className="flex h-11 items-center justify-center gap-2 rounded-md bg-[#169b2f] px-4 text-sm font-bold text-white shadow transition hover:bg-[#19b336]"
                >
                  <Zap size={17} />
                  {t.buyNow}
                </button>
              </div>

              {/* Platform badges with official logos */}
              <PlatformBadges platform={product.platform} />
            </div>

            {/* Info cards row: Age Rating + Regions */}
            <div className="grid gap-4 sm:grid-cols-[1.25fr_1fr]">
              <div className="rounded-sm border border-white/25 bg-gradient-to-r from-[#0f2927] via-[#2b7454] to-[#b59c2e] p-4 shadow">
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
                <p className="mt-2 text-[10px] text-white/90">
                  Classificação etária: Coordenação de Classificação Indicativa
                </p>
              </div>

              <div className="flex flex-col justify-center rounded-sm border border-white/25 bg-gradient-to-r from-[#0f2927] via-[#2b7454] to-[#b59c2e] p-4 text-center shadow">
                <p className="text-xs font-bold text-white">
                  {t.availableRegions}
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
            className="flex w-full items-center justify-between rounded-sm bg-[#0f2927] px-5 py-2.5 text-left font-bold text-[#eab308] transition hover:bg-[#0d3b37]"
          >
            <span>{t.relatedProducts}</span>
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
                  <div className="w-full overflow-hidden rounded-sm bg-[#0f2927]">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-24 w-full object-cover transition duration-300 group-hover:scale-105"
                    />
                  </div>
                  <p className="mt-2 line-clamp-1 text-xs font-bold text-white group-hover:text-[#eab308]">
                    {item.name}
                  </p>
                  <p className="text-xs font-extrabold text-white/90">
                    {formatStorePrice(item.price)}
                  </p>
                  <div className="mt-1 flex gap-0.5 text-white/85">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        size={11}
                        className={
                          i < item.rating
                            ? "fill-[#eab308] text-[#eab308]"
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
          <div className="overflow-hidden rounded-sm bg-[#0f2927]">
            <button
              type="button"
              onClick={() => setOpenDetails((v) => !v)}
              className="flex w-full items-center justify-between px-5 py-2.5 text-left font-bold text-[#eab308] transition hover:bg-[#0d3b37]"
            >
              <span>{t.technicalDetails}</span>
              {openDetails ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
            </button>
            {openDetails && (
              <div className="grid gap-3 border-t border-white/10 bg-[#071615]/50 p-5 text-sm sm:grid-cols-2 md:grid-cols-3">
                <div>
                  <span className="text-white/80">Desenvolvedor:</span>
                  <p className="font-semibold">{product.technicalDetails.developer}</p>
                </div>
                <div>
                  <span className="text-white/80">Publicadora:</span>
                  <p className="font-semibold">{product.technicalDetails.publisher}</p>
                </div>
                <div>
                  <span className="text-white/80">Lançamento:</span>
                  <p className="font-semibold">{product.technicalDetails.releaseDate}</p>
                </div>
                <div>
                  <span className="text-white/80">Gênero:</span>
                  <p className="font-semibold">{product.technicalDetails.genre}</p>
                </div>
                <div className="sm:col-span-2">
                  <span className="text-white/80">Idiomas:</span>
                  <p className="font-semibold">{product.technicalDetails.languages}</p>
                </div>
              </div>
            )}
          </div>

          {/* Requisitos de Sistema */}
          <div className="overflow-hidden rounded-sm bg-[#0f2927]">
            <button
              type="button"
              onClick={() => setOpenRequirements((v) => !v)}
              className="flex w-full items-center justify-between px-5 py-2.5 text-left font-bold text-[#eab308] transition hover:bg-[#0d3b37]"
            >
              <span>{t.systemRequirements}</span>
              {openRequirements ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
            </button>
            {openRequirements && (
              <div className="grid gap-6 border-t border-white/10 bg-[#071615]/50 p-5 text-sm md:grid-cols-2">
                <div>
                  <h3 className="mb-2 font-bold text-[#eab308]">Mínimos</h3>
                  <ul className="space-y-1 text-white/85">
                    {product.systemRequirements.minimum.map((req) => (
                      <li key={req}>• {req}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="mb-2 font-bold text-[#eab308]">Recomendados</h3>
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
          <div className="overflow-hidden rounded-sm bg-[#0f2927]">
            <button
              type="button"
              onClick={() => setOpenReviews((v) => !v)}
              className="flex w-full items-center justify-between px-5 py-2.5 text-left font-bold text-[#eab308] transition hover:bg-[#0d3b37]"
            >
              <span>{t.customerReviews} ({reviews.length})</span>
              {openReviews ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
            </button>
            {openReviews && (
              <div className="space-y-4 border-t border-white/10 bg-[#071615]/50 p-5 text-sm">
                <form
                  onSubmit={handleSubmitReview}
                  className="rounded-md border border-white/15 bg-[#0f2927]/50 p-4"
                >
                  <h3 className="font-bold text-[#eab308]">Deixe sua avaliação</h3>
                  <div className="mt-2 flex items-center gap-1">
                    {Array.from({ length: 5 }).map((_, i) => {
                      const starValue = i + 1;
                      const active = starValue <= (hoverRating || reviewRating);
                      return (
                        <button
                          key={starValue}
                          type="button"
                          onClick={() => setReviewRating(starValue)}
                          onMouseEnter={() => setHoverRating(starValue)}
                          onMouseLeave={() => setHoverRating(0)}
                          aria-label={`Avaliar com ${starValue} estrela${starValue > 1 ? "s" : ""}`}
                          className="p-0.5 transition hover:scale-110"
                        >
                          <Star
                            size={20}
                            className={
                              active
                                ? "fill-[#eab308] text-[#eab308]"
                                : "text-white/35"
                            }
                          />
                        </button>
                      );
                    })}
                    <span className="ml-2 text-xs text-white/90">
                      {reviewRating} de 5
                    </span>
                  </div>

                  <textarea
                    value={reviewComment}
                    onChange={(e) => setReviewComment(e.target.value)}
                    maxLength={500}
                    rows={3}
                    placeholder="Conte o que você achou deste jogo..."
                    className="mt-3 w-full rounded-md border border-white/20 bg-[#071615]/80 px-3 py-2 text-sm text-white placeholder:text-white/45 focus:border-[#eab308] focus:outline-none"
                  />

                  <div className="mt-2 flex items-center justify-between gap-3">
                    <span className="text-xs text-white/80">
                      {reviewComment.length}/500 caracteres
                    </span>
                    <button
                      type="submit"
                      disabled={submittingReview}
                      className="rounded-md bg-[#eab308] px-4 py-2 text-xs font-bold text-[#071615] shadow transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {submittingReview ? "Enviando..." : "Enviar avaliação"}
                    </button>
                  </div>
                </form>

                {reviews.length === 0 ? (
                  <p className="text-white/85">
                    Ainda não há avaliações para este jogo. Seja o primeiro a avaliar após a compra!
                  </p>
                ) : (
                  reviews.map((rev) => (
                    <div
                      key={rev.id}
                      className="rounded-md bg-[#0f2927]/70 p-4"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-white">{rev.author}</span>
                        <span className="text-xs text-white/80">{rev.date}</span>
                      </div>
                      <div className="mt-1 flex gap-0.5">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            size={13}
                            className={
                              i < rev.rating
                                ? "fill-[#eab308] text-[#eab308]"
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
    <Suspense fallback={<div className="min-h-screen bg-[#071615]" />}>
      <ProductDetailContent params={params} />
    </Suspense>
  );
}
