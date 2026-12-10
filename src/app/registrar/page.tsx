"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import toast from "react-hot-toast";
import { useStore } from "@/context/StoreContext";
import { DatePicker } from "@/app/components/ui/DatePicker";

function formatCPF(value: string) {
  const digits = value.replace(/\D/g, "").slice(0, 11);
  return digits
    .replace(/(\d{3})(\d)/, "$1.$2")
    .replace(/(\d{3})(\d)/, "$1.$2")
    .replace(/(\d{3})(\d{1,2})$/, "$1-$2");
}

function isValidCPF(value: string): boolean {
  const cpf = value.replace(/\D/g, "");
  if (cpf.length !== 11 || /^(\d)\1{10}$/.test(cpf)) return false;

  let sum = 0;
  for (let i = 0; i < 9; i++) {
    sum += parseInt(cpf.charAt(i), 10) * (10 - i);
  }
  let remainder = (sum * 10) % 11;
  if (remainder === 10 || remainder === 11) remainder = 0;
  if (remainder !== parseInt(cpf.charAt(9), 10)) return false;

  sum = 0;
  for (let i = 0; i < 10; i++) {
    sum += parseInt(cpf.charAt(i), 10) * (11 - i);
  }
  remainder = (sum * 10) % 11;
  if (remainder === 10 || remainder === 11) remainder = 0;
  return remainder === parseInt(cpf.charAt(10), 10);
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

export default function RegisterPage() {
  const [form, setForm] = useState({
    fullName: "",
    birthDate: "",
    cpf: "",
    phone: "",
    email: "",
    confirmEmail: "",
    password: "",
  });

  const { register } = useStore();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.fullName.trim() || !form.email.trim() || !form.password.trim()) {
      toast.error("Preencha nome, e-mail e senha.");
      return;
    }
    if (form.cpf && !isValidCPF(form.cpf)) {
      toast.error("CPF inválido. Verifique os números digitados.");
      return;
    }
    if (form.email !== form.confirmEmail) {
      toast.error("Os endereços de e-mail não coincidem.");
      return;
    }
    const ok = await register({
      fullName: form.fullName,
      birthDate: form.birthDate,
      cpf: form.cpf,
      phone: form.phone,
      email: form.email,
      password: form.password,
    });
    if (ok) router.push("/perfil");
  };

  return (
    <main className="min-h-screen bg-[#071615] text-white">
      <section className="mx-auto max-w-[1360px] px-4 py-10 sm:py-12">
        <div className="mx-auto mb-4 max-w-[680px]">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-md bg-[#0f2927] px-4 py-2 text-sm font-bold text-white transition hover:bg-[#eab308] hover:text-[#071615]"
          >
            <ArrowLeft size={16} /> Voltar para a página inicial
          </Link>
        </div>
        <form
          onSubmit={handleSubmit}
          className="mx-auto max-w-[680px] rounded-xl bg-[#0f2927] px-6 py-10 shadow-2xl sm:px-12"
        >
          <Link href="/" className="mb-6 flex items-center justify-center gap-2">
            <img
              src="/fortnite/f91ff.png"
              alt="Mejor"
              className="size-14 object-contain"
            />
            <span className="text-4xl font-extrabold tracking-wider text-[#eab308] sm:text-5xl">
              MEJOR
            </span>
          </Link>

          <h1 className="mb-8 text-center text-3xl font-bold">Registrar-se</h1>

          <div className="space-y-4">
            <input
              type="text"
              placeholder="Nome e sobrenome"
              value={form.fullName}
              onChange={(e) => setForm({ ...form, fullName: e.target.value })}
              className="h-14 w-full rounded-md bg-[#071615] px-4 text-white outline-none ring-1 ring-white/10 placeholder:text-white/80 focus:ring-[#eab308]"
            />

            <div className="grid gap-4 sm:grid-cols-2">
              <DatePicker
                value={form.birthDate}
                onChange={(birthDate) => setForm({ ...form, birthDate })}
                placeholder="Data de nascimento"
              />

              <input
                type="text"
                inputMode="numeric"
                placeholder="CPF (000.000.000-00)"
                value={form.cpf}
                onChange={(e) =>
                  setForm({ ...form, cpf: formatCPF(e.target.value) })
                }
                maxLength={14}
                className="h-14 w-full rounded-md bg-[#071615] px-4 text-white outline-none ring-1 ring-white/10 placeholder:text-white/80 focus:ring-[#eab308]"
              />
            </div>

            <input
              type="tel"
              inputMode="numeric"
              placeholder="Telefone ((00) 00000-0000)"
              value={form.phone}
              onChange={(e) =>
                setForm({ ...form, phone: formatPhone(e.target.value) })
              }
              maxLength={15}
              className="h-14 w-full rounded-md bg-[#071615] px-4 text-white outline-none ring-1 ring-white/10 placeholder:text-white/80 focus:ring-[#eab308]"
            />

            <input
              type="email"
              placeholder="Endereço de e-mail"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="h-14 w-full rounded-md bg-[#071615] px-4 text-white outline-none ring-1 ring-white/10 placeholder:text-white/80 focus:ring-[#eab308]"
            />

            <input
              type="email"
              placeholder="Confirmar endereço de e-mail"
              value={form.confirmEmail}
              onChange={(e) =>
                setForm({ ...form, confirmEmail: e.target.value })
              }
              className="h-14 w-full rounded-md bg-[#071615] px-4 text-white outline-none ring-1 ring-white/10 placeholder:text-white/80 focus:ring-[#eab308]"
            />

            <input
              type="password"
              placeholder="Senha"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              className="h-14 w-full rounded-md bg-[#071615] px-4 text-white outline-none ring-1 ring-white/10 placeholder:text-white/80 focus:ring-[#eab308]"
            />
          </div>

          <button
            type="submit"
            className="mt-8 h-14 w-full rounded-md bg-[#071615] text-lg font-bold transition hover:bg-[#eab308] hover:text-[#071615]"
          >
            Criar conta
          </button>

          <p className="mt-5 text-center text-sm text-white/80">
            Já possui conta?{" "}
            <Link href="/login" className="font-bold text-[#eab308] underline">
              Entrar
            </Link>
          </p>
        </form>
      </section>
    </main>
  );
}
