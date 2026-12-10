"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  Copy,
  QrCode,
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

function buildPixPayload(amount: number, customerName: string, cpf: string) {
  const cleanName = customerName
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^A-Za-z0-9 ]/g, "")
    .toUpperCase()
    .slice(0, 20);
  const cleanCpf = cpf.replace(/\D/g, "").slice(0, 11);
  const formattedAmount = amount.toFixed(2);
  return `00020126580014BR.GOV.BCB.PIX0136mejor-pix-${cleanCpf || "00000000000"}520400005303986540${formattedAmount.length}${formattedAmount}5802BR5911MEJOR GAMES6009SAO PAULO62150511${cleanName.replace(/\s/g, "").slice(0, 11) || "MEJORORDER"}6304A1B2`;
}

export default function PixPaymentPage() {
  const router = useRouter();
  const { checkout, addBalance } = useStore();
  const [pending, setPending] = useState<PendingCheckout | null>(null);
  const [confirming, setConfirming] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(900); // 15 min

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem("mejor_pending_checkout");
      if (raw) setPending(JSON.parse(raw));
    } catch {
      // Ignore
    }
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsLeft((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  if (!pending) {
    return (
      <main className="flex min-h-screen flex-col bg-[#002c2b] text-white">
        <Header />
        <section className="mx-auto flex max-w-lg flex-1 flex-col items-center justify-center px-4 py-20 text-center">
          <QrCode size={48} className="text-[#ffbc11]" />
          <h1 className="mt-4 text-2xl font-extrabold">
            Nenhum pagamento Pix pendente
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

  const pixCode = buildPixPayload(
    pending.total,
    pending.billing.fullName,
    pending.billing.cpf
  );

  const minutes = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const seconds = String(secondsLeft % 60).padStart(2, "0");

  const handleConfirmPix = async () => {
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
      paymentMethod: "pix",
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
          href="/carrinho"
          className="mb-6 inline-flex items-center gap-1.5 text-sm font-semibold text-white/75 hover:text-[#ffbc11]"
        >
          <ArrowLeft size={16} /> Voltar ao carrinho
        </Link>

        <div className="rounded-2xl bg-[#076461] p-6 shadow-2xl sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/15 pb-5">
            <div className="flex items-center gap-3">
              <div className="grid size-12 place-items-center rounded-xl bg-[#002c2b] text-[#4ade80]">
                <QrCode size={26} />
              </div>
              <div>
                <h1 className="text-2xl font-extrabold">Pagamento via Pix</h1>
                <p className="text-xs text-white/75">
                  Gerado para {pending.billing.fullName} (CPF: {pending.billing.cpf})
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1.5 rounded-full bg-[#002c2b] px-3 py-1.5 text-xs font-bold text-[#ffbc11]">
              <Clock size={14} /> Expira em {minutes}:{seconds}
            </div>
          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-[220px_1fr] md:items-center">
            {/* QR Code visual */}
            <div className="mx-auto flex size-52 flex-col items-center justify-center rounded-xl bg-white p-4 text-[#002c2b] shadow-lg">
              <QrCode size={148} strokeWidth={1.6} />
              <span className="mt-1 text-[10px] font-extrabold uppercase tracking-wider">
                Escaneie no app do banco
              </span>
            </div>

            <div className="space-y-4">
              <div>
                <p className="text-xs uppercase tracking-wider text-white/70">
                  Valor exato a pagar
                </p>
                <p className="text-3xl font-extrabold text-[#ffbc11]">
                  {formatPrice(pending.total)}
                </p>
                <p className="mt-1 text-xs text-white/75">
                  Entrega: {pending.shippingName} (
                  {pending.shippingCost === 0
                    ? "Grátis"
                    : formatPrice(pending.shippingCost)}
                  )
                </p>
              </div>

              <div>
                <p className="mb-1.5 text-xs font-bold text-white/85">
                  Pix Copia e Cola:
                </p>
                <div className="flex items-center gap-2 rounded-lg bg-[#002c2b] p-3">
                  <code className="flex-1 break-all font-mono text-[11px] text-white/85">
                    {pixCode}
                  </code>
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard?.writeText(pixCode);
                      toast.success("Código Pix copiado!");
                    }}
                    className="grid size-9 shrink-0 place-items-center rounded-md bg-[#ffbc11] text-[#002c2b] transition hover:brightness-110"
                    aria-label="Copiar código Pix"
                  >
                    <Copy size={16} />
                  </button>
                </div>
              </div>

              <button
                type="button"
                disabled={confirming}
                onClick={handleConfirmPix}
                className="flex h-12 w-full items-center justify-center gap-2 rounded-md bg-[#4ade80] text-sm font-extrabold text-[#002c2b] transition hover:brightness-110 disabled:opacity-60"
              >
                <CheckCircle2 size={18} />
                {confirming
                  ? "Confirmando pagamento..."
                  : "Já paguei — Confirmar pedido"}
              </button>

              <p className="flex items-center gap-1.5 text-[11px] text-white/65">
                <ShieldCheck size={14} className="text-[#4ade80]" />
                Ambiente seguro. NF-e vinculada ao CPF {pending.billing.cpf}.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
