"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  BarChart3,
  LogOut,
  Package,
  Plus,
  ShieldCheck,
} from "lucide-react";
import { Header } from "@/app/components/layout/Header";
import { Footer } from "@/app/components/layout/Footer";
import { AdminCharts } from "@/app/components/admin/AdminCharts";
import { formatPrice } from "@/lib/catalog";
import { useStore } from "@/context/StoreContext";

export default function ProfilePage() {
  const {
    user,
    orders,
    products,
    categories,
    updateProfile,
    logout,
    formatStorePrice,
    t,
  } = useStore();

  const [form, setForm] = useState({
    displayName: user.displayName,
    fullName: user.fullName,
    email: user.email,
    phone: user.phone,
    birthDate: user.birthDate,
  });

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile(form);
  };

  const totalRevenue = orders.reduce((acc, o) => acc + o.total, 0);

  return (
    <main className="flex min-h-screen flex-col bg-[#071615] text-white">
      <Header />

      <section className="mx-auto w-full max-w-[1220px] flex-1 px-4 py-10">
        <div className="mb-5">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-md bg-[#0f2927] px-4 py-2 text-sm font-bold text-white transition hover:bg-[#eab308] hover:text-[#071615]"
          >
            <ArrowLeft size={16} /> {t.backHome}
          </Link>
        </div>

        <div className="rounded-b-[40px] rounded-t-xl bg-gradient-to-r from-[#0f2927] to-[#eab308] px-8 py-8 shadow-xl">
          <div className="flex flex-col items-center gap-6 md:flex-row">
            <div className="grid size-28 place-items-center rounded-full bg-[#071615] text-4xl font-extrabold text-[#eab308] shadow">
              {user.displayName.charAt(0).toUpperCase()}
            </div>
            <div className="flex-1 text-center md:text-left">
              <div className="flex flex-wrap items-center justify-center gap-2.5 md:justify-start">
                <h1 className="text-3xl font-extrabold sm:text-4xl">
                  {t.profileTitle} {user.displayName}
                </h1>
                {user.isAdmin && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#071615] px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-[#eab308]">
                    <ShieldCheck size={14} /> Admin
                  </span>
                )}
              </div>
              <p className="mt-1 text-white/90">{user.email}</p>
            </div>
            <div className="flex flex-col items-center gap-2 md:items-end">
              <span className="text-xs font-bold uppercase tracking-wider text-[#071615]">
                {t.walletBalance}
              </span>
              <div className="rounded-md bg-[#071615] px-4 py-2 text-xl font-extrabold text-[#eab308]">
                {formatStorePrice(user.balance)}
              </div>
              <Link
                href="/carteira"
                className="inline-flex items-center gap-1 rounded-md bg-[#071615] px-3.5 py-1.5 text-xs font-extrabold text-white transition hover:bg-white hover:text-[#071615]"
              >
                <Plus size={14} /> {t.addBalance}
              </Link>
              {user.loggedIn && (
                <button
                  type="button"
                  onClick={logout}
                  className="mt-1 flex items-center gap-1.5 text-xs font-bold text-[#071615] hover:underline"
                >
                  <LogOut size={14} /> Sair da conta
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <form onSubmit={handleSave} className="space-y-6">
            <div className="rounded-xl bg-[#0f2927] p-6 shadow">
              <h2 className="text-xl font-bold text-[#eab308]">
                Informações públicas
              </h2>
              <label className="mt-4 block text-sm font-semibold">
                Nome de Exibição
                <input
                  value={form.displayName}
                  onChange={(e) =>
                    setForm({ ...form, displayName: e.target.value })
                  }
                  className="mt-2 h-12 w-full rounded-md bg-white px-4 text-[#071615] outline-none"
                />
              </label>
            </div>

            <div className="rounded-xl bg-[#0f2927] p-6 shadow">
              <h2 className="text-xl font-bold text-[#eab308]">
                Informações pessoais
              </h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <label className="text-sm font-semibold">
                  Email
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="mt-1.5 h-12 w-full rounded-md bg-white px-4 text-[#071615] outline-none"
                  />
                </label>
                <label className="text-sm font-semibold">
                  Nome e Sobrenome
                  <input
                    value={form.fullName}
                    onChange={(e) =>
                      setForm({ ...form, fullName: e.target.value })
                    }
                    className="mt-1.5 h-12 w-full rounded-md bg-white px-4 text-[#071615] outline-none"
                  />
                </label>
                <label className="text-sm font-semibold">
                  Telefone
                  <input
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="mt-1.5 h-12 w-full rounded-md bg-white px-4 text-[#071615] outline-none"
                  />
                </label>
                <label className="text-sm font-semibold">
                  Data de Nascimento
                  <input
                    type="date"
                    value={form.birthDate}
                    onChange={(e) =>
                      setForm({ ...form, birthDate: e.target.value })
                    }
                    className="mt-1.5 h-12 w-full rounded-md bg-white px-4 text-[#071615] outline-none"
                  />
                </label>
              </div>
            </div>

            <button
              type="submit"
              className="h-12 rounded-md bg-[#eab308] px-8 font-extrabold text-[#071615] transition hover:brightness-110"
            >
              {t.saveChanges}
            </button>
          </form>

          <aside className="h-fit rounded-xl bg-[#0f2927] p-6 shadow">
            <div className="flex items-center gap-2 text-xl font-bold text-[#eab308]">
              <Package size={22} />
              <h2>Meus Pedidos ({orders.length})</h2>
            </div>
            <p className="mt-3 text-sm text-white/80">
              Acompanhe todos os seus pedidos e acesse as chaves digitais na aba
              dedicada.
            </p>
            <Link
              href="/pedidos"
              className="mt-5 inline-flex h-11 w-full items-center justify-center rounded-md bg-[#071615] text-sm font-bold text-[#eab308] transition hover:bg-[#eab308] hover:text-[#071615]"
            >
              Abrir Meus Pedidos
            </Link>
          </aside>
        </div>

        {/* Admin Dashboard Summary — only visible when user.isAdmin is true */}
        {user.isAdmin && (
          <section className="mt-12 space-y-6 rounded-xl border border-[#eab308]/40 bg-[#0f2927] p-6 shadow-2xl">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/15 pb-4">
              <div className="flex items-center gap-2.5">
                <BarChart3 size={26} className="text-[#eab308]" />
                <div>
                  <h2 className="text-2xl font-extrabold text-[#eab308]">
                    Resumo da Loja (Admin)
                  </h2>
                  <p className="text-xs text-white/90">
                    Indicadores em tempo real, gráficos de desempenho e últimos
                    pedidos.
                  </p>
                </div>
              </div>
              <Link
                href="/admin"
                className="rounded-md bg-[#eab308] px-5 py-2.5 text-xs font-extrabold text-[#071615] transition hover:brightness-110"
              >
                Abrir Painel Administrativo Completo
              </Link>
            </div>

            {/* KPIs */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-lg bg-[#071615] p-4">
                <p className="text-[11px] uppercase text-white/85">Receita</p>
                <p className="mt-1 text-xl font-extrabold text-[#4ade80]">
                  {formatPrice(totalRevenue)}
                </p>
              </div>
              <div className="rounded-lg bg-[#071615] p-4">
                <p className="text-[11px] uppercase text-white/85">Pedidos</p>
                <p className="mt-1 text-xl font-extrabold text-[#eab308]">
                  {orders.length}
                </p>
              </div>
              <div className="rounded-lg bg-[#071615] p-4">
                <p className="text-[11px] uppercase text-white/85">Produtos</p>
                <p className="mt-1 text-xl font-extrabold text-white">
                  {products.length}
                </p>
              </div>
              <div className="rounded-lg bg-[#071615] p-4">
                <p className="text-[11px] uppercase text-white/85">
                  Categorias
                </p>
                <p className="mt-1 text-xl font-extrabold text-white">
                  {categories.length}
                </p>
              </div>
            </div>

            {/* Charts */}
            <AdminCharts products={products} orders={orders} compact />

            {/* Últimos pedidos */}
            <div className="rounded-xl bg-[#071615]/75 p-4">
              <h3 className="mb-3 text-sm font-extrabold text-[#eab308]">
                Últimos pedidos registrados
              </h3>
              {orders.length === 0 ? (
                <p className="text-xs text-white/85">
                  Nenhum pedido registrado ainda.
                </p>
              ) : (
                <div className="space-y-2">
                  {orders.slice(0, 4).map((o) => (
                    <div
                      key={o.id}
                      className="flex items-center justify-between rounded-md bg-[#0f2927]/50 px-3.5 py-2.5 text-xs"
                    >
                      <div>
                        <span className="font-bold text-[#eab308]">{o.id}</span>
                        <span className="ml-2 text-white/90">
                          {o.customerName || "Cliente"} • {o.date}
                        </span>
                      </div>
                      <span className="font-extrabold text-[#4ade80]">
                        {formatPrice(o.total)}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>
        )}
      </section>

      <Footer />
    </main>
  );
}
