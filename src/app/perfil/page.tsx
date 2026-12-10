"use client";

import { useState } from "react";
import Link from "next/link";
import { LogOut, Package, Plus, ShieldCheck, Trash2 } from "lucide-react";
import toast from "react-hot-toast";
import { Header } from "@/app/components/layout/Header";
import { Footer } from "@/app/components/layout/Footer";
import { formatPrice, Product } from "@/lib/catalog";
import { useStore } from "@/context/StoreContext";

export default function ProfilePage() {
  const {
    user,
    orders,
    products,
    categories,
    updateProfile,
    logout,
    addProduct,
    deleteProduct,
  } = useStore();

  const [form, setForm] = useState({
    displayName: user.displayName,
    fullName: user.fullName,
    email: user.email,
    phone: user.phone,
    birthDate: user.birthDate,
  });

  // Admin quick-create state
  const [prodName, setProdName] = useState("");
  const [prodCategory, setProdCategory] = useState<Product["category"]>("Jogos");
  const [prodPrice, setProdPrice] = useState("");
  const [prodImage, setProdImage] = useState("/fortnite/02016.png");

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile(form);
  };

  const handleCreateProduct = (e: React.FormEvent) => {
    e.preventDefault();
    const numericPrice = parseFloat(prodPrice.replace(",", "."));
    if (!prodName.trim() || isNaN(numericPrice) || numericPrice <= 0) {
      toast.error("Informe um nome válido e um preço maior que zero.");
      return;
    }

    const slug = prodName
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");

    const newProduct: Product = {
      id: `${slug}-${Date.now()}`,
      slug: `${slug}-${Date.now().toString().slice(-4)}`,
      name: prodName.trim(),
      category: prodCategory,
      price: numericPrice,
      image: prodImage.trim() || "/fortnite/02016.png",
      description: "Jogo digital com entrega imediata na plataforma Mejor.",
      platform: "Steam Windows",
      ageRating: {
        label: "Classificação Indicativa: 12 ANOS",
        age: "12",
        color: "#eab308",
        description: "Violência fantasiosa",
      },
      regions: "Brasil, América Latina.",
      rating: 5,
      technicalDetails: {
        developer: "Studio Partner",
        publisher: "MEJOR Publishing",
        releaseDate: "2026",
        genre: prodCategory,
        languages: "Português (BR), Inglês",
      },
      systemRequirements: {
        minimum: ["SO: Windows 10", "Memória: 8 GB RAM", "Armazenamento: 10 GB"],
        recommended: ["SO: Windows 11", "Memória: 16 GB RAM", "Armazenamento: 10 GB SSD"],
      },
      reviews: [],
    };

    addProduct(newProduct);
    setProdName("");
    setProdCategory("Jogos");
    setProdPrice("");
    setProdImage("");
  };

  return (
    <main className="flex min-h-screen flex-col bg-[#002c2b] text-white">
      <Header />

      <section className="mx-auto w-full max-w-[1220px] flex-1 px-4 py-10">
        <div className="rounded-b-[40px] rounded-t-xl bg-gradient-to-r from-[#076461] to-[#ffbc11] px-8 py-8 shadow-xl">
          <div className="flex flex-col items-center gap-6 md:flex-row">
            <div className="grid size-28 place-items-center rounded-full bg-[#002c2b] text-4xl font-extrabold text-[#ffbc11] shadow">
              {user.displayName.charAt(0).toUpperCase()}
            </div>
            <div className="flex-1 text-center md:text-left">
              <div className="flex flex-wrap items-center justify-center gap-2.5 md:justify-start">
                <h1 className="text-3xl font-extrabold sm:text-4xl">
                  Olá, {user.displayName}
                </h1>
                {user.isAdmin && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#002c2b] px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-[#ffbc11]">
                    <ShieldCheck size={14} /> Admin
                  </span>
                )}
              </div>
              <p className="mt-1 text-white/90">{user.email}</p>
            </div>
            <div className="flex flex-col items-center gap-2 md:items-end">
              <span className="text-xs font-bold uppercase tracking-wider text-[#002c2b]">
                Saldo na carteira
              </span>
              <div className="rounded-md bg-[#002c2b] px-4 py-2 text-xl font-extrabold text-[#ffbc11]">
                {formatPrice(user.balance)}
              </div>
              <Link
                href="/carteira"
                className="inline-flex items-center gap-1 rounded-md bg-[#002c2b] px-3.5 py-1.5 text-xs font-extrabold text-white transition hover:bg-white hover:text-[#002c2b]"
              >
                <Plus size={14} /> Adicionar Saldo
              </Link>
              {user.loggedIn && (
                <button
                  type="button"
                  onClick={logout}
                  className="mt-1 flex items-center gap-1.5 text-xs font-bold text-[#002c2b] hover:underline"
                >
                  <LogOut size={14} /> Sair da conta
                </button>
              )}
            </div>
          </div>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <form onSubmit={handleSave} className="space-y-6">
            <div className="rounded-xl bg-[#076461] p-6 shadow">
              <h2 className="text-xl font-bold text-[#ffbc11]">
                Informações públicas
              </h2>
              <label className="mt-4 block text-sm font-semibold">
                Nome de Exibição
                <input
                  value={form.displayName}
                  onChange={(e) =>
                    setForm({ ...form, displayName: e.target.value })
                  }
                  className="mt-2 h-12 w-full rounded-md bg-white px-4 text-[#002c2b] outline-none"
                />
              </label>
            </div>

            <div className="rounded-xl bg-[#076461] p-6 shadow">
              <h2 className="text-xl font-bold text-[#ffbc11]">
                Informações pessoais
              </h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <label className="text-sm font-semibold">
                  Email
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="mt-1.5 h-12 w-full rounded-md bg-white px-4 text-[#002c2b] outline-none"
                  />
                </label>
                <label className="text-sm font-semibold">
                  Nome e Sobrenome
                  <input
                    value={form.fullName}
                    onChange={(e) =>
                      setForm({ ...form, fullName: e.target.value })
                    }
                    className="mt-1.5 h-12 w-full rounded-md bg-white px-4 text-[#002c2b] outline-none"
                  />
                </label>
                <label className="text-sm font-semibold">
                  Telefone
                  <input
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="mt-1.5 h-12 w-full rounded-md bg-white px-4 text-[#002c2b] outline-none"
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
                    className="mt-1.5 h-12 w-full rounded-md bg-white px-4 text-[#002c2b] outline-none"
                  />
                </label>
              </div>
            </div>

            <button
              type="submit"
              className="h-12 rounded-md bg-[#ffbc11] px-8 font-extrabold text-[#002c2b] transition hover:brightness-110"
            >
              Salvar Alterações
            </button>
          </form>

          <aside className="h-fit rounded-xl bg-[#076461] p-6 shadow">
            <div className="flex items-center gap-2 text-xl font-bold text-[#ffbc11]">
              <Package size={22} />
              <h2>Meus Pedidos ({orders.length})</h2>
            </div>
            <p className="mt-3 text-sm text-white/80">
              Acompanhe todos os seus pedidos e acesse as chaves digitais na aba
              dedicada.
            </p>
            <Link
              href="/pedidos"
              className="mt-5 inline-flex h-11 w-full items-center justify-center rounded-md bg-[#002c2b] text-sm font-bold text-[#ffbc11] transition hover:bg-[#ffbc11] hover:text-[#002c2b]"
            >
              Abrir Meus Pedidos
            </Link>
          </aside>
        </div>

        {/* Admin section — only visible when user.isAdmin is true */}
        {user.isAdmin && (
          <section className="mt-12 rounded-xl border border-[#ffbc11]/40 bg-[#076461] p-6 shadow-2xl">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-white/15 pb-4">
              <div className="flex items-center gap-2.5">
                <ShieldCheck size={26} className="text-[#ffbc11]" />
                <div>
                  <h2 className="text-2xl font-extrabold text-[#ffbc11]">
                    Área do Administrador
                  </h2>
                  <p className="text-xs text-white/75">
                    Gerencie os jogos da vitrine diretamente pelo seu perfil.
                  </p>
                </div>
              </div>
              <Link
                href="/admin"
                className="rounded-md bg-[#002c2b] px-4 py-2 text-xs font-bold text-[#ffbc11] transition hover:bg-[#ffbc11] hover:text-[#002c2b]"
              >
                Abrir painel completo
              </Link>
            </div>

            <div className="grid gap-6 lg:grid-cols-[340px_1fr]">
              <form
                onSubmit={handleCreateProduct}
                className="space-y-3 rounded-lg bg-[#002c2b]/60 p-4"
              >
                <h3 className="font-bold text-white">Adicionar jogo rápido</h3>
                <input
                  placeholder="Nome do jogo"
                  value={prodName}
                  onChange={(e) => setProdName(e.target.value)}
                  className="h-10 w-full rounded-md bg-[#002c2b] px-3 text-sm outline-none ring-1 ring-white/10 focus:ring-[#ffbc11]"
                />
                <div className="grid grid-cols-2 gap-2">
                  <select
                    value={prodCategory}
                    onChange={(e) => setProdCategory(e.target.value)}
                    className="h-10 w-full rounded-md bg-[#002c2b] px-2 text-sm outline-none ring-1 ring-white/10 focus:ring-[#ffbc11]"
                  >
                    {categories.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                  <input
                    placeholder="Preço (ex: 59.90)"
                    value={prodPrice}
                    onChange={(e) => setProdPrice(e.target.value)}
                    className="h-10 w-full rounded-md bg-[#002c2b] px-3 text-sm outline-none ring-1 ring-white/10 focus:ring-[#ffbc11]"
                  />
                </div>
                <input
                  placeholder="Imagem (ex: /fortnite/02016.png)"
                  value={prodImage}
                  onChange={(e) => setProdImage(e.target.value)}
                  className="h-10 w-full rounded-md bg-[#002c2b] px-3 text-sm outline-none ring-1 ring-white/10 focus:ring-[#ffbc11]"
                />
                <button
                  type="submit"
                  className="flex h-10 w-full items-center justify-center gap-1.5 rounded-md bg-[#ffbc11] text-sm font-extrabold text-[#002c2b] transition hover:brightness-110"
                >
                  <Plus size={16} /> Cadastrar jogo
                </button>
              </form>

              <div className="max-h-72 space-y-2 overflow-y-auto pr-1">
                {products.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center gap-3 rounded-lg bg-[#002c2b] p-2.5"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-10 w-14 rounded object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-bold">{item.name}</p>
                      <p className="text-xs text-white/60">
                        {item.category} •{" "}
                        <span className="font-bold text-[#ffbc11]">
                          {formatPrice(item.price)}
                        </span>
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => deleteProduct(item.id)}
                      aria-label={`Remover ${item.name}`}
                      className="grid size-8 place-items-center rounded bg-white/10 text-white/80 transition hover:bg-red-600 hover:text-white"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}
      </section>

      <Footer />
    </main>
  );
}
