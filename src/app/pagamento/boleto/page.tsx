"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Barcode,
  CheckCircle2,
  Copy,
  FileText,
  ShieldCheck,
} from "lucide-react";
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

function buildBoletoLine(amount: number) {
  const cents = String(Math.round(amount * 100)).padStart(10, "0");
  return `23793.38128 60000.000003 00000.000401 1 9876${cents}`;
}

export default function BoletoPaymentPage() {
  const router = useRouter();
  const { checkout, addBalance } = useStore();
  const [pending, setPending] = useState<PendingCheckout | null>(null);
  const [confirming, setConfirming] = useState(false);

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
      <main className="flex min-h-screen flex-col bg-[#002c2b] text-white">
        <Header />
        <section className="mx-auto flex max-w-lg flex-1 flex-col items-center justify-center px-4 py-20 text-center">
          <Barcode size={48} className="text-[#ffbc11]" />
          <h1 className="mt-4 text-2xl font-extrabold">
            Nenhum boleto pendente
          </h1>
          <Link
            href="/carrinho"
            className="mt-6 rounded-md bg-[#ffbc11] px-6 py-3 font-bold text-[#002c2b]"
          >
            Voltar ao carrinho
          </Link>
        </section>
        <Footer />
      </main>
    );
  }

  const boletoLine = buildBoletoLine(pending.total);

  const handleConfirmBoleto = async () => {
    setConfirming(true);
    if (pending.mode === "wallet_deposit") {
      await addBalance(pending.total);
      setConfirming(false);
      sessionStorage.removeItem("mejor_pending_checkout");
      sessionStorage.removeItem("mejor_checkout_step1");
      router.push("/carteira");
      return;
    }

    const ok = await checkout({
      paymentMethod: "boleto",
      discountPercent: pending.discountPercent,
      billing: pending.billing,
    });
    setConfirming(false);
    if (ok) {
      sessionStorage.removeItem("mejor_pending_checkout");
      sessionStorage.removeItem("mejor_checkout_step1");
      router.push("/pedidos");
    }
  };

  return (
    <main className="flex min-h-screen flex-col bg-[#002c2b] text-white">
      <Header />

      <section className="mx-auto w-full max-w-[760px] flex-1 px-4 py-10">
        <Link
          href="/pagamento"
          className="mb-6 inline-flex items-center gap-1.5 text-sm font-semibold text-white/75 hover:text-[#ffbc11]"
        >
          <ArrowLeft size={16} /> Voltar às formas de pagamento
        </Link>

        <div className="rounded-2xl bg-[#076461] p-6 shadow-2xl sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/15 pb-5">
            <div className="flex items-center gap-3">
              <div className="grid size-12 place-items-center rounded-xl bg-[#002c2b] text-[#ffbc11]">
                <Barcode size={26} />
              </div>
              <div>
                <h1 className="text-2xl font-extrabold">Boleto Bancário</h1>
                <p className="text-xs text-white/75">
                  Pagador: {pending.billing.fullName} • CPF{" "}
                  {pending.billing.cpf}
                </p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-xs text-white/70">Valor do boleto</p>
              <p className="text-3xl font-extrabold text-[#ffbc11]">
                {formatPrice(pending.total)}
              </p>
            </div>
          </div>

          <div className="mt-6 space-y-5">
            <div className="rounded-xl bg-white p-5 text-center text-[#002c2b] shadow">
              <div className="flex justify-center">
                <Barcode size={72} strokeWidth={1.5} className="w-full max-w-md" />
              </div>
              <p className="mt-2 font-mono text-xs font-bold tracking-wide sm:text-sm">
                {boletoLine}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg bg-[#002c2b] p-4 text-xs">
              <div className="flex items-center gap-2 text-white/85">
                <FileText size={16} className="text-[#ffbc11]" />
                <span>
                  Vencimento em <strong>3 dias úteis</strong> • Compensação em
                  até 24h úteis (suportado via Stripe Boleto)
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  navigator.clipboard?.writeText(boletoLine);
                  toast.success("Linha digitável copiada!");
                }}
                className="flex items-center gap-1.5 rounded-md bg-[#ffbc11] px-3 py-2 font-extrabold text-[#002c2b] transition hover:brightness-110"
              >
                <Copy size={14} /> Copiar código
              </button>
            </div>

            <button
              type="button"
              disabled={confirming}
              onClick={handleConfirmBoleto}
              className="flex h-13 w-full items-center justify-center gap-2 rounded-md bg-[#ffbc11] text-base font-extrabold text-[#002c2b] transition hover:brightness-110 disabled:opacity-60"
            >
              <CheckCircle2 size={18} />
              {confirming
                ? "Registrando boleto..."
                : "Confirmar emissão do Boleto"}
            </button>

            <p className="flex items-center justify-center gap-1.5 text-xs text-white/70">
              <ShieldCheck size={14} className="text-[#4ade80]" />
              Endereço fiscal: {pending.billing.street}, {pending.billing.number}{" "}
              - {pending.billing.city}/{pending.billing.state}
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
