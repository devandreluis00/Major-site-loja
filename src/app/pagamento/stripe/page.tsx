"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, CreditCard, Lock, ShieldCheck } from "lucide-react";
import toast from "react-hot-toast";
import { Header } from "@/app/components/layout/Header";
import { Footer } from "@/app/components/layout/Footer";
import { formatPrice } from "@/lib/catalog";
import { BillingInfo, useStore } from "@/context/StoreContext";

interface PendingCheckout {
  mode?: "order" | "wallet_deposit";
  total: number;
  discountPercent: number;
  shippingCost: number;
  shippingName: string;
  billing: BillingInfo;
}

export default function StripePaymentPage() {
  const router = useRouter();
  const { checkout, addBalance } = useStore();
  const [pending, setPending] = useState<PendingCheckout | null>(null);
  const [cardNumber, setCardNumber] = useState("");
  const [cardName, setCardName] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");
  const [processing, setProcessing] = useState(false);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem("mejor_pending_checkout");
      if (raw) {
        const parsed = JSON.parse(raw);
        setPending(parsed);
        setCardName(parsed.billing?.fullName ?? "");
      }
    } catch {
      // Ignore
    }
  }, []);

  if (!pending) {
    return (
      <main className="flex min-h-screen flex-col bg-[#071615] text-white">
        <Header />
        <section className="mx-auto flex max-w-lg flex-1 flex-col items-center justify-center px-4 py-20 text-center">
          <CreditCard size={48} className="text-[#eab308]" />
          <h1 className="mt-4 text-2xl font-extrabold">
            Nenhum pagamento Stripe pendente
          </h1>
          <Link
            href="/carrinho"
            className="mt-6 rounded-md bg-[#eab308] px-6 py-3 font-bold text-[#071615]"
          >
            Voltar ao carrinho
          </Link>
        </section>
        <Footer />
      </main>
    );
  }

  const handlePayStripe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (cardNumber.replace(/\D/g, "").length < 12 || !cardName.trim() || !expiry.trim() || cvv.length < 3) {
      toast.error("Preencha os dados do cartão corretamente.");
      return;
    }

    setProcessing(true);
    if (pending.mode === "wallet_deposit") {
      await addBalance(pending.total);
      setProcessing(false);
      sessionStorage.removeItem("mejor_pending_checkout");
      sessionStorage.removeItem("mejor_checkout_step1");
      router.push("/carteira");
      return;
    }

    const ok = await checkout({
      paymentMethod: "stripe",
      discountPercent: pending.discountPercent,
      billing: pending.billing,
    });
    setProcessing(false);
    if (ok) {
      sessionStorage.removeItem("mejor_pending_checkout");
      sessionStorage.removeItem("mejor_checkout_step1");
      router.push("/pedidos");
    }
  };

  return (
    <main className="flex min-h-screen flex-col bg-[#071615] text-white">
      <Header />

      <section className="mx-auto w-full max-w-[760px] flex-1 px-4 py-10">
        <Link
          href="/carrinho"
          className="mb-6 inline-flex items-center gap-1.5 text-sm font-semibold text-white/90 hover:text-[#eab308]"
        >
          <ArrowLeft size={16} /> Voltar ao carrinho
        </Link>

        <div className="rounded-2xl bg-[#0f2927] p-6 shadow-2xl sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/15 pb-5">
            <div className="flex items-center gap-3">
              <div className="grid size-12 place-items-center rounded-xl bg-[#635bff] text-white">
                <CreditCard size={24} />
              </div>
              <div>
                <h1 className="text-2xl font-extrabold">
                  Pagamento com Cartão (Stripe)
                </h1>
                <p className="text-xs text-white/90">
                  Faturamento: {pending.billing.fullName} • CPF{" "}
                  {pending.billing.cpf}
                </p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-xs text-white/85">Total</p>
              <p className="text-2xl font-extrabold text-[#eab308]">
                {formatPrice(pending.total)}
              </p>
            </div>
          </div>

          <form onSubmit={handlePayStripe} className="mt-6 space-y-4">
            <div>
              <label className="mb-1 block text-xs font-bold text-white/80">
                Número do cartão
              </label>
              <input
                placeholder="0000 0000 0000 0000"
                inputMode="numeric"
                maxLength={19}
                value={cardNumber}
                onChange={(e) => setCardNumber(e.target.value)}
                className="h-12 w-full rounded-md bg-[#071615] px-4 text-sm outline-none ring-1 ring-white/10 focus:ring-[#635bff]"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold text-white/80">
                Nome impresso no cartão
              </label>
              <input
                placeholder="Nome completo"
                value={cardName}
                onChange={(e) => setCardName(e.target.value)}
                className="h-12 w-full rounded-md bg-[#071615] px-4 text-sm outline-none ring-1 ring-white/10 focus:ring-[#635bff]"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="mb-1 block text-xs font-bold text-white/80">
                  Validade (MM/AA)
                </label>
                <input
                  placeholder="12/29"
                  maxLength={5}
                  value={expiry}
                  onChange={(e) => setExpiry(e.target.value)}
                  className="h-12 w-full rounded-md bg-[#071615] px-4 text-sm outline-none ring-1 ring-white/10 focus:ring-[#635bff]"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold text-white/80">
                  CVV
                </label>
                <input
                  placeholder="123"
                  inputMode="numeric"
                  maxLength={4}
                  value={cvv}
                  onChange={(e) => setCvv(e.target.value.replace(/\D/g, ""))}
                  className="h-12 w-full rounded-md bg-[#071615] px-4 text-sm outline-none ring-1 ring-white/10 focus:ring-[#635bff]"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={processing}
              className="mt-2 flex h-13 w-full items-center justify-center gap-2 rounded-md bg-[#635bff] text-base font-extrabold text-white transition hover:brightness-110 disabled:opacity-60"
            >
              <Lock size={17} />
              {processing
                ? "Processando via Stripe..."
                : `Pagar ${formatPrice(pending.total)} com Stripe`}
            </button>

            <p className="flex items-center justify-center gap-1.5 text-xs text-white/85">
              <ShieldCheck size={14} className="text-[#4ade80]" />
              Checkout preparado para Stripe • Endereço: {pending.billing.street}
              , {pending.billing.number} - {pending.billing.city}/
              {pending.billing.state}
            </p>
          </form>
        </div>
      </section>

      <Footer />
    </main>
  );
}
