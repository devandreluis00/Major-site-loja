"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, CreditCard, Wallet } from "lucide-react";
import toast from "react-hot-toast";
import { Header } from "@/app/components/layout/Header";
import { Footer } from "@/app/components/layout/Footer";
import { formatPrice } from "@/lib/catalog";
import { useStore } from "@/context/StoreContext";

const PRESET_AMOUNTS = [20, 50, 100, 200];

export default function WalletPage() {
  const router = useRouter();
  const { user } = useStore();
  const [selectedAmount, setSelectedAmount] = useState<number>(50);
  const [customAmount, setCustomAmount] = useState("");

  const effectiveAmount = customAmount.trim()
    ? parseFloat(customAmount.replace(",", "."))
    : selectedAmount;

  const handleDeposit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!Number.isFinite(effectiveAmount) || effectiveAmount <= 0 || effectiveAmount > 5000) {
      toast.error("Informe um valor válido entre R$ 1,00 e R$ 5.000,00.");
      return;
    }

    sessionStorage.setItem(
      "mejor_checkout_step1",
      JSON.stringify({
        mode: "wallet_deposit",
        cep: "",
        addressFromCep: { street: "", neighborhood: "", city: "", state: "" },
        discountPercent: 0,
        couponCode: null,
        shippingCost: 0,
        shippingName: "Crédito Digital na Carteira MEJOR",
        subtotal: effectiveAmount,
        total: effectiveAmount,
      })
    );
    router.push("/checkout/dados");
  };

  return (
    <main className="flex min-h-screen flex-col bg-[#002c2b] text-white">
      <Header />

      <section className="mx-auto w-full max-w-[820px] flex-1 px-4 py-10">
        <Link
          href="/perfil"
          className="mb-6 inline-flex items-center gap-1.5 text-sm font-semibold text-white/75 transition hover:text-[#ffbc11]"
        >
          <ArrowLeft size={16} /> Voltar ao perfil
        </Link>

        <div className="rounded-2xl bg-gradient-to-r from-[#076461] to-[#0a837f] p-6 shadow-xl sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="grid size-14 place-items-center rounded-xl bg-[#002c2b] text-[#ffbc11] shadow">
                <Wallet size={28} />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-white/75">
                  Carteira MEJOR
                </p>
                <h1 className="text-3xl font-extrabold text-[#ffbc11]">
                  {formatPrice(user.balance)}
                </h1>
              </div>
            </div>
            {!user.loggedIn && (
              <Link
                href="/login"
                className="rounded-md bg-[#ffbc11] px-4 py-2 text-xs font-extrabold text-[#002c2b]"
              >
                Entrar para salvar no banco
              </Link>
            )}
          </div>
        </div>

        <form
          onSubmit={handleDeposit}
          className="mt-6 space-y-6 rounded-2xl bg-[#076461] p-6 shadow-xl sm:p-8"
        >
          <div>
            <h2 className="text-xl font-bold text-[#ffbc11]">
              Adicionar saldo à carteira
            </h2>
            <p className="mt-1 text-xs text-white/75">
              Escolha um valor rápido ou digite o valor que deseja adicionar.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {PRESET_AMOUNTS.map((val) => {
              const isSelected = !customAmount.trim() && selectedAmount === val;
              return (
                <button
                  key={val}
                  type="button"
                  onClick={() => {
                    setSelectedAmount(val);
                    setCustomAmount("");
                  }}
                  className={`h-14 rounded-lg text-lg font-extrabold transition ${
                    isSelected
                      ? "bg-[#ffbc11] text-[#002c2b] shadow-lg"
                      : "bg-[#002c2b] text-white hover:bg-[#002c2b]/70"
                  }`}
                >
                  {formatPrice(val)}
                </button>
              );
            })}
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-white/80">
              Ou digite outro valor (R$)
            </label>
            <input
              type="text"
              inputMode="decimal"
              placeholder="Ex: 75,00"
              value={customAmount}
              onChange={(e) => setCustomAmount(e.target.value)}
              className="h-12 w-full rounded-md bg-[#002c2b] px-4 text-base text-white outline-none ring-1 ring-white/10 placeholder:text-white/50 focus:ring-[#ffbc11]"
            />
          </div>

          {/* Área preparada para futuro gateway de pagamento */}
          <div className="rounded-lg border border-dashed border-white/25 bg-[#002c2b]/50 p-4">
            <div className="flex items-center gap-2 text-sm font-bold text-[#ffbc11]">
              <CreditCard size={17} />
              Integração de pagamento (Preparado)
            </div>
            <p className="mt-1 text-xs text-white/75">
              O saldo é creditado imediatamente para testes. Esta etapa já está
              pronta para conectar Pix ou Cartão via gateway (Mercado Pago /
              Stripe) quando desejar.
            </p>
          </div>

          <button
            type="submit"
            className="flex h-14 w-full items-center justify-center gap-2 rounded-md bg-[#ffbc11] text-base font-extrabold text-[#002c2b] transition hover:brightness-110"
          >
            Continuar para Dados ({Number.isFinite(effectiveAmount) && effectiveAmount > 0
              ? formatPrice(effectiveAmount)
              : "saldo"})
            <ArrowRight size={18} />
          </button>
        </form>
      </section>

      <Footer />
    </main>
  );
}
