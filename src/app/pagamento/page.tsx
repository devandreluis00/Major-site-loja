"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Barcode, CreditCard, QrCode, Wallet } from "lucide-react";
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

export default function PaymentMethodPage() {
  const router = useRouter();
  const { user, checkout } = useStore();
  const [pending, setPending] = useState<PendingCheckout | null>(null);
  const [payingWallet, setPayingWallet] = useState(false);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem("mejor_pending_checkout");
      if (raw) setPending(JSON.parse(raw));
    } catch {
      // Ignore
    }
  }, []);

  if (!pending) {
    return (
      <main className="flex min-h-screen flex-col bg-[#071615] text-white">
        <Header />
        <section className="mx-auto flex max-w-lg flex-1 flex-col items-center justify-center px-4 py-20 text-center">
          <h1 className="text-2xl font-extrabold">
            Nenhum pedido em andamento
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

  const handlePayWithWallet = async () => {
    setPayingWallet(true);
    const ok = await checkout({
      paymentMethod: "wallet",
      discountPercent: pending.discountPercent,
      billing: pending.billing,
    });
    setPayingWallet(false);
    if (ok) {
      sessionStorage.removeItem("mejor_pending_checkout");
      sessionStorage.removeItem("mejor_checkout_step1");
      router.push("/pedidos");
    }
  };

  return (
    <main className="flex min-h-screen flex-col bg-[#071615] text-white">
      <Header />

      <section className="mx-auto w-full max-w-[820px] flex-1 px-4 py-10">
        <div className="mb-6 flex items-center gap-2 text-xs font-bold text-white/80">
          <Link href="/carrinho" className="hover:text-[#eab308]">
            1. Carrinho
          </Link>
          <span>→</span>
          <Link href="/checkout/dados" className="hover:text-[#eab308]">
            2. Dados e Nota Fiscal
          </Link>
          <span>→</span>
          <span className="text-[#eab308]">3. Pagamento</span>
        </div>

        <Link
          href="/checkout/dados"
          className="mb-4 inline-flex items-center gap-1.5 text-sm font-semibold text-white/90 hover:text-[#eab308]"
        >
          <ArrowLeft size={16} /> Voltar aos dados
        </Link>

        <div className="rounded-2xl bg-[#0f2927] p-6 shadow-2xl sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/15 pb-5">
            <div>
              <h1 className="text-2xl font-extrabold">
                Escolha a forma de pagamento
              </h1>
              <p className="mt-1 text-xs text-white/90">
                NF-e para {pending.billing.fullName} (CPF: {pending.billing.cpf})
              </p>
            </div>
            <div className="text-right">
              <p className="text-xs text-white/85">Total a pagar</p>
              <p className="text-3xl font-extrabold text-[#eab308]">
                {formatPrice(pending.total)}
              </p>
            </div>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {/* Pix */}
            <Link
              href="/pagamento/pix"
              className="flex flex-col items-center justify-between rounded-xl bg-[#071615] p-5 text-center ring-1 ring-white/10 transition hover:-translate-y-1 hover:ring-[#4ade80]"
            >
              <QrCode size={36} className="text-[#4ade80]" />
              <div className="mt-3">
                <h2 className="text-lg font-extrabold text-white">Pix</h2>
                <p className="mt-1 text-xs text-white/85">
                  Aprovação imediata com QR Code e Copia e Cola.
                </p>
              </div>
              <span className="mt-4 w-full rounded-md bg-[#4ade80] py-2 text-xs font-extrabold text-[#071615]">
                Pagar com Pix
              </span>
            </Link>

            {/* Stripe / Cartão */}
            <Link
              href="/pagamento/stripe"
              className="flex flex-col items-center justify-between rounded-xl bg-[#071615] p-5 text-center ring-1 ring-white/10 transition hover:-translate-y-1 hover:ring-[#635bff]"
            >
              <CreditCard size={36} className="text-[#a5b4fc]" />
              <div className="mt-3">
                <h2 className="text-lg font-extrabold text-white">
                  Cartão (Stripe)
                </h2>
                <p className="mt-1 text-xs text-white/85">
                  Cartão de crédito em ambiente seguro Stripe.
                </p>
              </div>
              <span className="mt-4 w-full rounded-md bg-[#635bff] py-2 text-xs font-extrabold text-white">
                Pagar com Cartão
              </span>
            </Link>

            {/* Boleto Bancário */}
            <Link
              href="/pagamento/boleto"
              className="flex flex-col items-center justify-between rounded-xl bg-[#071615] p-5 text-center ring-1 ring-white/10 transition hover:-translate-y-1 hover:ring-[#eab308]"
            >
              <Barcode size={36} className="text-[#eab308]" />
              <div className="mt-3">
                <h2 className="text-lg font-extrabold text-white">
                  Boleto Bancário
                </h2>
                <p className="mt-1 text-xs text-white/85">
                  Compensação em até 1 dia útil (via Stripe Boleto).
                </p>
              </div>
              <span className="mt-4 w-full rounded-md bg-white/15 py-2 text-xs font-extrabold text-white transition hover:bg-[#eab308] hover:text-[#071615]">
                Gerar Boleto
              </span>
            </Link>

            {/* Carteira MEJOR (oculta quando for depósito na própria carteira) */}
            {pending.mode !== "wallet_deposit" && (
            <div className="flex flex-col items-center justify-between rounded-xl bg-[#071615] p-5 text-center ring-1 ring-white/10">
              <Wallet size={36} className="text-[#eab308]" />
              <div className="mt-3">
                <h2 className="text-lg font-extrabold text-white">
                  Carteira MEJOR
                </h2>
                <p className="mt-1 text-xs text-white/85">
                  Saldo: <strong className="text-[#eab308]">{formatPrice(user.balance)}</strong>
                </p>
              </div>
              <button
                type="button"
                disabled={payingWallet || user.balance < pending.total}
                onClick={handlePayWithWallet}
                className="mt-4 w-full rounded-md bg-[#eab308] py-2 text-xs font-extrabold text-[#071615] transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40"
              >
                {payingWallet
                  ? "Processando..."
                  : user.balance < pending.total
                    ? "Saldo insuficiente"
                    : "Pagar com Saldo"}
              </button>
            </div>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
