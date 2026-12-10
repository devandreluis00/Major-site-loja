"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, FileText, MapPin } from "lucide-react";
import toast from "react-hot-toast";
import { Header } from "@/app/components/layout/Header";
import { Footer } from "@/app/components/layout/Footer";
import { formatPrice } from "@/lib/catalog";
import { useStore } from "@/context/StoreContext";

function formatCPF(value: string) {
  const digits = value.replace(/\D/g, "").slice(0, 11);
  return digits
    .replace(/(\d{3})(\d)/, "$1.$2")
    .replace(/(\d{3})(\d)/, "$1.$2")
    .replace(/(\d{3})(\d{1,2})$/, "$1-$2");
}

function formatPhone(value: string) {
  const digits = value.replace(/\D/g, "").slice(0, 11);
  if (digits.length <= 10) {
    return digits
      .replace(/(\d{2})(\d)/, "($1) $2")
      .replace(/(\d{4})(\d)/, "$1-$2");
  }
  return digits
    .replace(/(\d{2})(\d)/, "($1) $2")
    .replace(/(\d{5})(\d)/, "$1-$2");
}

function formatCEP(value: string) {
  const digits = value.replace(/\D/g, "").slice(0, 8);
  return digits.replace(/(\d{5})(\d)/, "$1-$2");
}

export default function CheckoutBillingPage() {
  const router = useRouter();
  const { user, cartTotal } = useStore();

  const [step1, setStep1] = useState<{
    mode?: "order" | "wallet_deposit";
    cep: string;
    discountPercent: number;
    shippingCost: number;
    shippingName: string;
    total: number;
  } | null>(null);

  const [form, setForm] = useState({
    fullName: "",
    cpf: "",
    phone: "",
    cep: "",
    street: "",
    number: "",
    complement: "",
    neighborhood: "",
    city: "",
    state: "",
  });

  // Auto-fill from logged-in user + step 1 CEP/ViaCEP
  useEffect(() => {
    let savedCep = "";
    let savedAddr = { street: "", neighborhood: "", city: "", state: "" };

    try {
      const raw = sessionStorage.getItem("mejor_checkout_step1");
      if (raw) {
        const parsed = JSON.parse(raw);
        setStep1(parsed);
        savedCep = parsed.cep || "";
        if (parsed.addressFromCep) savedAddr = parsed.addressFromCep;
      }
    } catch {
      // Ignore
    }

    setForm((prev) => ({
      ...prev,
      fullName: prev.fullName || user.fullName || "",
      cpf: prev.cpf || user.cpf || "",
      phone: prev.phone || user.phone || "",
      cep: prev.cep || savedCep,
      street: prev.street || savedAddr.street,
      neighborhood: prev.neighborhood || savedAddr.neighborhood,
      city: prev.city || savedAddr.city,
      state: prev.state || savedAddr.state,
    }));
  }, [user]);

  const handleCepChange = async (value: string) => {
    const formatted = formatCEP(value);
    setForm((prev) => ({ ...prev, cep: formatted }));
    const digits = formatted.replace(/\D/g, "");
    if (digits.length !== 8) return;

    try {
      const res = await fetch(`https://viacep.com.br/ws/${digits}/json/`);
      const data = await res.json();
      if (!data.erro) {
        setForm((prev) => ({
          ...prev,
          street: data.logradouro || prev.street,
          neighborhood: data.bairro || prev.neighborhood,
          city: data.localidade || prev.city,
          state: data.uf || prev.state,
        }));
      }
    } catch {
      // Ignore
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.fullName.trim() || form.cpf.replace(/\D/g, "").length !== 11) {
      toast.error("Preencha Nome completo e CPF válido.");
      return;
    }
    if (
      form.cep.replace(/\D/g, "").length !== 8 ||
      !form.street.trim() ||
      !form.number.trim() ||
      !form.city.trim()
    ) {
      toast.error("Preencha CEP, rua, número e cidade.");
      return;
    }

    sessionStorage.setItem(
      "mejor_pending_checkout",
      JSON.stringify({
        mode: step1?.mode ?? "order",
        total: step1?.total ?? cartTotal,
        discountPercent: step1?.discountPercent ?? 0,
        shippingCost: step1?.shippingCost ?? 0,
        shippingName: step1?.shippingName ?? "Entrega Digital Imediata",
        billing: form,
      })
    );

    router.push("/pagamento");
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
          <span className="text-[#eab308]">2. Dados e Nota Fiscal</span>
          <span>→</span>
          <span>3. Pagamento</span>
        </div>

        <Link
          href="/carrinho"
          className="mb-4 inline-flex items-center gap-1.5 text-sm font-semibold text-white/90 hover:text-[#eab308]"
        >
          <ArrowLeft size={16} /> Voltar ao carrinho
        </Link>

        <form
          onSubmit={handleSubmit}
          className="space-y-5 rounded-2xl bg-[#0f2927] p-6 shadow-2xl sm:p-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/15 pb-4">
            <div className="flex items-center gap-2.5">
              <FileText size={24} className="text-[#eab308]" />
              <div>
                <h1 className="text-2xl font-extrabold">
                  Dados para Nota Fiscal e Endereço
                </h1>
                <p className="text-xs text-white/90">
                  {user.loggedIn
                    ? "Preenchido automaticamente com os dados do seu cadastro."
                    : "Informe seus dados para emissão da NF-e."}
                </p>
              </div>
            </div>
            <span className="text-xl font-extrabold text-[#eab308]">
              {formatPrice(step1?.total ?? cartTotal)}
            </span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <input
              placeholder="Nome completo *"
              value={form.fullName}
              onChange={(e) => setForm({ ...form, fullName: e.target.value })}
              className="h-12 rounded-md bg-[#071615] px-4 text-sm outline-none ring-1 ring-white/10 placeholder:text-white/90 focus:ring-[#eab308]"
            />
            <input
              placeholder="CPF * (000.000.000-00)"
              inputMode="numeric"
              maxLength={14}
              value={form.cpf}
              onChange={(e) =>
                setForm({ ...form, cpf: formatCPF(e.target.value) })
              }
              className="h-12 rounded-md bg-[#071615] px-4 text-sm outline-none ring-1 ring-white/10 placeholder:text-white/90 focus:ring-[#eab308]"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <input
              placeholder="Telefone ((00) 00000-0000)"
              inputMode="numeric"
              maxLength={15}
              value={form.phone}
              onChange={(e) =>
                setForm({ ...form, phone: formatPhone(e.target.value) })
              }
              className="h-12 rounded-md bg-[#071615] px-4 text-sm outline-none ring-1 ring-white/10 placeholder:text-white/90 focus:ring-[#eab308]"
            />
            <input
              placeholder="CEP * (00000-000)"
              inputMode="numeric"
              maxLength={9}
              value={form.cep}
              onChange={(e) => handleCepChange(e.target.value)}
              className="h-12 rounded-md bg-[#071615] px-4 text-sm outline-none ring-1 ring-white/10 placeholder:text-white/90 focus:ring-[#eab308]"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-[1fr_130px]">
            <input
              placeholder="Rua / Logradouro *"
              value={form.street}
              onChange={(e) => setForm({ ...form, street: e.target.value })}
              className="h-12 rounded-md bg-[#071615] px-4 text-sm outline-none ring-1 ring-white/10 placeholder:text-white/90 focus:ring-[#eab308]"
            />
            <input
              placeholder="Número *"
              value={form.number}
              onChange={(e) => setForm({ ...form, number: e.target.value })}
              className="h-12 rounded-md bg-[#071615] px-4 text-sm outline-none ring-1 ring-white/10 placeholder:text-white/90 focus:ring-[#eab308]"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-4">
            <input
              placeholder="Complemento"
              value={form.complement}
              onChange={(e) => setForm({ ...form, complement: e.target.value })}
              className="h-12 rounded-md bg-[#071615] px-4 text-sm outline-none ring-1 ring-white/10 placeholder:text-white/90 focus:ring-[#eab308]"
            />
            <input
              placeholder="Bairro"
              value={form.neighborhood}
              onChange={(e) =>
                setForm({ ...form, neighborhood: e.target.value })
              }
              className="h-12 rounded-md bg-[#071615] px-4 text-sm outline-none ring-1 ring-white/10 placeholder:text-white/90 focus:ring-[#eab308]"
            />
            <input
              placeholder="Cidade *"
              value={form.city}
              onChange={(e) => setForm({ ...form, city: e.target.value })}
              className="h-12 rounded-md bg-[#071615] px-4 text-sm outline-none ring-1 ring-white/10 placeholder:text-white/90 focus:ring-[#eab308]"
            />
            <input
              placeholder="UF"
              maxLength={2}
              value={form.state}
              onChange={(e) =>
                setForm({ ...form, state: e.target.value.toUpperCase() })
              }
              className="h-12 rounded-md bg-[#071615] px-4 text-sm uppercase outline-none ring-1 ring-white/10 placeholder:text-white/90 focus:ring-[#eab308]"
            />
          </div>

          <p className="flex items-center gap-1.5 text-xs text-white/85">
            <MapPin size={13} className="text-[#eab308]" />
            Ao digitar o CEP, rua, bairro, cidade e estado são preenchidos
            automaticamente.
          </p>

          <button
            type="submit"
            className="flex h-14 w-full items-center justify-center gap-2 rounded-md bg-[#eab308] text-base font-extrabold text-[#071615] transition hover:brightness-110"
          >
            Ir para Pagamento <ArrowRight size={18} />
          </button>
        </form>
      </section>

      <Footer />
    </main>
  );
}
