"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowRight,
  Minus,
  Plus,
  ShoppingBag,
  Tag,
  Trash2,
  Truck,
} from "lucide-react";
import toast from "react-hot-toast";
import { Header } from "@/app/components/layout/Header";
import { Footer } from "@/app/components/layout/Footer";
import { formatPrice } from "@/lib/catalog";
import { useStore } from "@/context/StoreContext";

const VALID_COUPONS: Record<string, number> = {
  MEJOR10: 10,
  VIP20: 20,
};

function formatCEP(value: string) {
  const digits = value.replace(/\D/g, "").slice(0, 8);
  return digits.replace(/(\d{5})(\d)/, "$1-$2");
}

export default function CartPage() {
  const router = useRouter();
  const { cart, cartTotal, removeFromCart, updateQuantity } = useStore();

  const [couponInput, setCouponInput] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState<{
    code: string;
    percent: number;
  } | null>(null);
  const [cep, setCep] = useState("");
  const [loadingCep, setLoadingCep] = useState(false);
  const [addressFromCep, setAddressFromCep] = useState({
    street: "",
    neighborhood: "",
    city: "",
    state: "",
  });
  const [shippingOptions, setShippingOptions] = useState<
    { id: string; carrier: string; name: string; price: number; days: string }[]
  >([]);
  const [selectedShippingId, setSelectedShippingId] = useState("");

  const hasPhysicalItems = cart.some(
    (item) => item.product.deliveryType === "PHYSICAL"
  );
  const selectedShipping = shippingOptions.find(
    (opt) => opt.id === selectedShippingId
  );
  const shippingCost = hasPhysicalItems ? selectedShipping?.price ?? 0 : 0;

  const discountValue = appliedCoupon
    ? cartTotal * (appliedCoupon.percent / 100)
    : 0;
  const finalTotal = Math.max(0, cartTotal - discountValue + shippingCost);

  const handleCalculateShipping = async (rawCep: string) => {
    const formatted = formatCEP(rawCep);
    setCep(formatted);
    const digits = formatted.replace(/\D/g, "");
    if (digits.length !== 8) return;

    setLoadingCep(true);
    try {
      const [viaRes, shipRes] = await Promise.all([
        fetch(`https://viacep.com.br/ws/${digits}/json/`),
        fetch("/api/shipping", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ cep: digits, hasPhysical: hasPhysicalItems }),
        }),
      ]);

      if (viaRes.ok) {
        const via = await viaRes.json();
        if (!via.erro) {
          setAddressFromCep({
            street: via.logradouro || "",
            neighborhood: via.bairro || "",
            city: via.localidade || "",
            state: via.uf || "",
          });
        }
      }

      if (shipRes.ok) {
        const shipData = await shipRes.json();
        if (Array.isArray(shipData.options) && shipData.options.length > 0) {
          setShippingOptions(shipData.options);
          setSelectedShippingId(shipData.options[0].id);
          toast.success("Frete calculado!");
        }
      }
    } catch {
      toast.error("Não foi possível consultar o CEP.");
    } finally {
      setLoadingCep(false);
    }
  };

  const handleApplyCoupon = () => {
    const code = couponInput.trim().toUpperCase();
    const percent = VALID_COUPONS[code];
    if (!percent) {
      toast.error("Cupom inválido. Tente MEJOR10 ou VIP20.");
      return;
    }
    setAppliedCoupon({ code, percent });
    toast.success(`Cupom ${code} aplicado (${percent}% OFF)!`);
  };

  const handleProceedToBilling = () => {
    if (hasPhysicalItems && !selectedShipping) {
      toast.error("Informe seu CEP para calcular o frete antes de continuar.");
      return;
    }

    sessionStorage.setItem(
      "mejor_checkout_step1",
      JSON.stringify({
        cep,
        addressFromCep,
        discountPercent: appliedCoupon?.percent ?? 0,
        couponCode: appliedCoupon?.code ?? null,
        shippingCost,
        shippingName: hasPhysicalItems
          ? selectedShipping?.name ?? "Transportadora"
          : "Entrega Digital Imediata",
        subtotal: cartTotal,
        total: finalTotal,
      })
    );

    router.push("/checkout/dados");
  };

  return (
    <main className="flex min-h-screen flex-col bg-[#002c2b] text-white">
      <Header />

      <section className="mx-auto w-full max-w-[1400px] flex-1 px-4 py-10">
        {/* Stepper */}
        <div className="mb-6 flex items-center gap-2 text-xs font-bold text-white/60">
          <span className="text-[#ffbc11]">1. Carrinho</span>
          <span>→</span>
          <span>2. Dados e Nota Fiscal</span>
          <span>→</span>
          <span>3. Pagamento</span>
        </div>

        <h1 className="mb-8 text-3xl font-extrabold sm:text-4xl">
          Meu carrinho
        </h1>

        {cart.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-xl bg-[#076461] px-6 py-16 text-center">
            <ShoppingBag size={52} className="text-[#ffbc11]" />
            <h2 className="mt-4 text-2xl font-bold">Seu carrinho está vazio</h2>
            <p className="mt-2 text-white/75">
              Explore nosso catálogo de jogos e moedas para começar.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link
                href="/produtos"
                className="rounded-md bg-[#ffbc11] px-6 py-3 font-bold text-[#002c2b] transition hover:brightness-110"
              >
                Ver jogos
              </Link>
              <Link
                href="/"
                className="rounded-md bg-[#002c2b] px-6 py-3 font-bold text-white transition hover:bg-[#0a837f]"
              >
                Voltar para o início
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid gap-8 lg:grid-cols-[1fr_400px]">
            {/* Lista de produtos */}
            <div className="space-y-4">
              {cart.map(({ product, quantity }) => (
                <article
                  key={product.id}
                  className="flex flex-col gap-4 rounded-lg bg-[#076461] p-4 shadow sm:flex-row sm:items-center"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-24 w-full rounded object-cover sm:w-36"
                  />
                  <div className="flex-1">
                    <Link
                      href={
                        product.category === "Moedas"
                          ? "/moedas"
                          : `/produtos/${product.slug}`
                      }
                      className="text-xl font-bold hover:text-[#ffbc11]"
                    >
                      {product.name}
                    </Link>
                    <p className="text-xs text-white/70">
                      {product.deliveryType === "PHYSICAL"
                        ? "Produto Físico (Entrega)"
                        : "Produto Digital (Sem frete)"}
                    </p>
                    <p className="mt-2 text-lg font-extrabold text-[#ffbc11]">
                      {formatPrice(product.price * quantity)}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-4 sm:justify-end">
                    <div className="flex items-center rounded-md bg-[#002c2b]">
                      <button
                        type="button"
                        onClick={() => updateQuantity(product.id, quantity - 1)}
                        aria-label="Diminuir quantidade"
                        className="grid size-9 place-items-center transition hover:text-[#ffbc11]"
                      >
                        <Minus size={16} />
                      </button>
                      <span className="w-8 text-center text-sm font-bold">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(product.id, quantity + 1)}
                        aria-label="Aumentar quantidade"
                        className="grid size-9 place-items-center transition hover:text-[#ffbc11]"
                      >
                        <Plus size={16} />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeFromCart(product.id)}
                      aria-label={`Remover ${product.name}`}
                      className="grid size-9 place-items-center rounded-md bg-[#002c2b]/60 text-white/80 transition hover:bg-red-600 hover:text-white"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </article>
              ))}
            </div>

            {/* Resumo: Cupom + Frete por CEP */}
            <aside className="h-fit space-y-5 rounded-xl bg-[#076461] p-6 shadow-xl">
              <h2 className="text-2xl font-bold">Resumo do pedido</h2>

              {/* Cupom */}
              <div>
                <label className="mb-1.5 flex items-center gap-1.5 text-xs font-bold text-[#ffbc11]">
                  <Tag size={14} /> Cupom de desconto (MEJOR10 ou VIP20)
                </label>
                <div className="flex gap-2">
                  <input
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    placeholder="Digite o cupom"
                    className="h-10 flex-1 rounded-md bg-[#002c2b] px-3 text-sm uppercase outline-none ring-1 ring-white/10 focus:ring-[#ffbc11]"
                  />
                  <button
                    type="button"
                    onClick={handleApplyCoupon}
                    className="rounded-md bg-[#002c2b] px-4 text-xs font-bold text-[#ffbc11] transition hover:bg-[#ffbc11] hover:text-[#002c2b]"
                  >
                    Aplicar
                  </button>
                </div>
                {appliedCoupon && (
                  <p className="mt-1.5 text-xs font-semibold text-[#4ade80]">
                    Cupom {appliedCoupon.code} ativo (-{appliedCoupon.percent}%)
                  </p>
                )}
              </div>

              {/* Calcular Frete por CEP */}
              <div>
                <label className="mb-1.5 flex items-center gap-1.5 text-xs font-bold text-[#ffbc11]">
                  <Truck size={14} /> Calcular frete (CEP)
                </label>
                <div className="relative">
                  <input
                    value={cep}
                    onChange={(e) => handleCalculateShipping(e.target.value)}
                    inputMode="numeric"
                    maxLength={9}
                    placeholder="00000-000"
                    className="h-10 w-full rounded-md bg-[#002c2b] px-3 text-sm outline-none ring-1 ring-white/10 focus:ring-[#ffbc11]"
                  />
                  {loadingCep && (
                    <span className="absolute right-3 top-2.5 text-xs text-[#ffbc11]">
                      Calculando...
                    </span>
                  )}
                </div>

                {hasPhysicalItems && shippingOptions.length > 0 && (
                  <div className="mt-2.5 space-y-2">
                    {shippingOptions.map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setSelectedShippingId(opt.id)}
                        className={`flex w-full items-center justify-between rounded-md px-3 py-2 text-left text-xs transition ${
                          selectedShippingId === opt.id
                            ? "bg-[#ffbc11] text-[#002c2b]"
                            : "bg-[#002c2b] text-white"
                        }`}
                      >
                        <div>
                          <p className="font-bold">{opt.name}</p>
                          <p className="opacity-75">{opt.days}</p>
                        </div>
                        <span className="font-extrabold">
                          {formatPrice(opt.price)}
                        </span>
                      </button>
                    ))}
                  </div>
                )}

                {!hasPhysicalItems && (
                  <p className="mt-1.5 text-xs text-[#4ade80]">
                    Todos os itens são digitais — frete grátis!
                  </p>
                )}
              </div>

              {/* Totais */}
              <div className="space-y-2 border-y border-white/15 py-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-white/75">Subtotal</span>
                  <span>{formatPrice(cartTotal)}</span>
                </div>
                {appliedCoupon && (
                  <div className="flex justify-between text-[#4ade80]">
                    <span>Desconto ({appliedCoupon.code})</span>
                    <span>-{formatPrice(discountValue)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-white/75">
                    {hasPhysicalItems ? "Frete" : "Entrega digital"}
                  </span>
                  <span className="font-semibold text-[#4ade80]">
                    {hasPhysicalItems
                      ? selectedShipping
                        ? formatPrice(selectedShipping.price)
                        : "Informe o CEP"
                      : "Grátis"}
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between text-xl font-extrabold">
                <span>Total</span>
                <span className="text-[#ffbc11]">
                  {formatPrice(finalTotal)}
                </span>
              </div>

              <button
                type="button"
                onClick={handleProceedToBilling}
                className="flex h-13 w-full items-center justify-center gap-2 rounded-md bg-[#ffbc11] text-base font-extrabold text-[#002c2b] transition hover:brightness-110"
              >
                Continuar <ArrowRight size={18} />
              </button>
            </aside>
          </div>
        )}
      </section>

      <Footer />
    </main>
  );
}
