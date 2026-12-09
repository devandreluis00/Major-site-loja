"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { useStore } from "@/context/StoreContext";

export default function RegisterPage() {
  const [form, setForm] = useState({
    fullName: "",
    birthDate: "",
    cpf: "",
    phone: "",
    email: "",
    confirmEmail: "",
    password: "",
    isAdmin: false,
  });

  const { register } = useStore();
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.fullName.trim() || !form.email.trim() || !form.password.trim()) {
      toast.error("Preencha nome, e-mail e senha.");
      return;
    }
    if (form.email !== form.confirmEmail) {
      toast.error("Os endereços de e-mail não coincidem.");
      return;
    }
    register({
      fullName: form.fullName,
      birthDate: form.birthDate,
      cpf: form.cpf,
      phone: form.phone,
      email: form.email,
      isAdmin: form.isAdmin,
    });
    router.push("/perfil");
  };

  return (
    <main className="min-h-screen bg-[#002c2b] text-white">
      <section className="mx-auto max-w-[1360px] px-4 py-12">
        <form
          onSubmit={handleSubmit}
          className="mx-auto max-w-[680px] rounded-xl bg-[#076461] px-6 py-10 shadow-2xl sm:px-12"
        >
          <Link href="/" className="mb-6 flex items-center justify-center gap-2">
            <img src="/fortnite/f91ff.png" alt="Mejor" className="size-14 object-contain" />
            <span className="text-4xl font-extrabold tracking-wider text-[#ffbc11] sm:text-5xl">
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
              className="h-14 w-full rounded-md bg-[#002c2b] px-4 text-white outline-none ring-1 ring-white/10 placeholder:text-white/60 focus:ring-[#ffbc11]"
            />
            <div className="grid gap-4 sm:grid-cols-2">
              <input
                type="date"
                value={form.birthDate}
                onChange={(e) => setForm({ ...form, birthDate: e.target.value })}
                className="h-14 w-full rounded-md bg-[#002c2b] px-4 text-white outline-none ring-1 ring-white/10 focus:ring-[#ffbc11]"
              />
              <input
                type="text"
                placeholder="CPF"
                value={form.cpf}
                onChange={(e) => setForm({ ...form, cpf: e.target.value })}
                className="h-14 w-full rounded-md bg-[#002c2b] px-4 text-white outline-none ring-1 ring-white/10 placeholder:text-white/60 focus:ring-[#ffbc11]"
              />
            </div>
            <input
              type="tel"
              placeholder="Telefone"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="h-14 w-full rounded-md bg-[#002c2b] px-4 text-white outline-none ring-1 ring-white/10 placeholder:text-white/60 focus:ring-[#ffbc11]"
            />
            <input
              type="email"
              placeholder="Endereço de e-mail"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="h-14 w-full rounded-md bg-[#002c2b] px-4 text-white outline-none ring-1 ring-white/10 placeholder:text-white/60 focus:ring-[#ffbc11]"
            />
            <input
              type="email"
              placeholder="Confirmar endereço de e-mail"
              value={form.confirmEmail}
              onChange={(e) => setForm({ ...form, confirmEmail: e.target.value })}
              className="h-14 w-full rounded-md bg-[#002c2b] px-4 text-white outline-none ring-1 ring-white/10 placeholder:text-white/60 focus:ring-[#ffbc11]"
            />
            <input
              type="password"
              placeholder="Senha"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              className="h-14 w-full rounded-md bg-[#002c2b] px-4 text-white outline-none ring-1 ring-white/10 placeholder:text-white/60 focus:ring-[#ffbc11]"
            />

            <label className="flex cursor-pointer items-center gap-3 rounded-md bg-[#002c2b]/70 px-4 py-3.5 ring-1 ring-white/10 transition hover:ring-[#ffbc11]/50">
              <input
                type="checkbox"
                checked={form.isAdmin}
                onChange={(e) => setForm({ ...form, isAdmin: e.target.checked })}
                className="size-4 accent-[#ffbc11]"
              />
              <div>
                <p className="text-sm font-bold text-white">
                  Criar como perfil Administrador
                </p>
                <p className="text-xs text-white/65">
                  Libera acesso ao painel de gerenciamento de jogos dentro do perfil.
                </p>
              </div>
            </label>
          </div>

          <button
            type="submit"
            className="mt-8 h-14 w-full rounded-md bg-[#002c2b] text-lg font-bold transition hover:bg-[#ffbc11] hover:text-[#002c2b]"
          >
            Criar conta
          </button>

          <p className="mt-5 text-center text-sm text-white/80">
            Já possui conta?{" "}
            <Link href="/login" className="font-bold text-[#ffbc11] underline">
              Entrar
            </Link>
          </p>
        </form>
      </section>
    </main>
  );
}
