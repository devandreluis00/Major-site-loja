"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  BarChart3,
  Coins,
  CreditCard,
  Gamepad2,
  Lock,
  Megaphone,
  Package,
  Pencil,
  Plus,
  Settings,
  ShieldCheck,
  Trash2,
  Upload,
  User,
  Users,
  X,
} from "lucide-react";
import toast from "react-hot-toast";
import { Header } from "@/app/components/layout/Header";
import { Footer } from "@/app/components/layout/Footer";
import { AdminCharts } from "@/app/components/admin/AdminCharts";
import { formatPrice, Product } from "@/lib/catalog";
import { OrderRecord, useStore } from "@/context/StoreContext";

const PLATFORMS = [
  "Steam Windows",
  "Epic Games",
  "PlayStation 5",
  "PlayStation 4",
  "Xbox Series X|S",
  "Xbox One",
  "Nintendo Switch",
];
const AGE_RATINGS = [
  { age: "L", label: "Classificação Indicativa: LIVRE", color: "#16a34a" },
  { age: "10", label: "Classificação Indicativa: 10 ANOS", color: "#0ea5e9" },
  { age: "12", label: "Classificação Indicativa: 12 ANOS", color: "#eab308" },
  { age: "14", label: "Classificação Indicativa: 14 ANOS", color: "#f97316" },
  { age: "16", label: "Classificação Indicativa: 16 ANOS", color: "#dc2626" },
  { age: "18", label: "Classificação Indicativa: 18 ANOS", color: "#111827" },
];

interface AdminCustomer {
  id: string;
  displayName: string;
  fullName: string;
  email: string;
  phone: string;
  cpf: string | null;
  balance: number;
  isAdmin: boolean;
  createdAt: string;
  ordersCount: number;
}

interface AdminOrder extends OrderRecord {
  status?: string;
}

interface Coupon {
  code: string;
  discount: number;
  active: boolean;
}

export default function AdminPage() {
  const {
    user,
    products,
    categories,
    gameCurrencies,
    homeConfig,
    orders: localOrders,
    updateHomeConfig,
    addProduct,
    updateProduct,
    deleteProduct,
    addCategory,
    deleteCategory,
    addGameCurrency,
    addCurrencyPack,
    updateCurrencyPack,
    deleteCurrencyPack,
  } = useStore();

  const [adminOrders, setAdminOrders] = useState<AdminOrder[] | null>(null);
  const [customers, setCustomers] = useState<AdminCustomer[]>([]);
  const [period, setPeriod] = useState<"hoje" | "7d" | "30d" | "todos">("todos");
  const orders: AdminOrder[] = adminOrders ?? localOrders;

  // Marketing coupons state
  const [coupons, setCoupons] = useState<Coupon[]>([
    { code: "MEJOR10", discount: 10, active: true },
    { code: "VIP20", discount: 20, active: true },
  ]);
  const [couponCode, setCouponCode] = useState("");
  const [couponDiscount, setCouponDiscount] = useState("10");

  const [layoutDraft, setLayoutDraft] = useState(homeConfig);

  useEffect(() => {
    setLayoutDraft(homeConfig);
  }, [homeConfig]);

  // Store settings state
  const [storeSettings, setStoreSettings] = useState({
    storeName: "MEJOR Games",
    supportEmail: "suporte@mejorgames.com",
    pixEnabled: true,
    cardEnabled: true,
    boletoEnabled: true,
    walletEnabled: true,
    refundPolicy:
      "Chaves digitais não resgatadas podem ser reembolsadas em até 7 dias corridos.",
  });

  useEffect(() => {
    if (!user.isAdmin) return;
    fetch("/api/admin/orders")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (Array.isArray(data?.orders)) {
          setAdminOrders(data.orders);
        }
      })
      .catch(() => {});

    fetch("/api/admin/users")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (Array.isArray(data?.users)) {
          setCustomers(data.users);
        }
      })
      .catch(() => {});
  }, [user.isAdmin]);

  const [activeTab, setActiveTab] = useState<
    "dashboard" | "jogos" | "moedas" | "pedidos" | "clientes" | "marketing" | "config"
  >("dashboard");
  const [newCategoryName, setNewCategoryName] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [productType, setProductType] = useState<"jogo" | "servico">("jogo");
  const [deliveryType, setDeliveryType] = useState<"DIGITAL" | "PHYSICAL">(
    "DIGITAL"
  );

  // Moedas tab state
  const [selectedCurrencySlug, setSelectedCurrencySlug] = useState("fortnite");
  const [editingPackId, setEditingPackId] = useState<string | null>(null);
  const [packName, setPackName] = useState("");
  const [packPrice, setPackPrice] = useState("");
  const [packImage, setPackImage] = useState("");
  const [newGameName, setNewGameName] = useState("");
  const [newCurrencyLabel, setNewCurrencyLabel] = useState("");
  const [name, setName] = useState("");
  const [category, setCategory] = useState<Product["category"]>("Jogos");
  const [price, setPrice] = useState("");
  const [originalPrice, setOriginalPrice] = useState("");
  const [image, setImage] = useState("");
  const [description, setDescription] = useState("");
  const [featured, setFeatured] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Platforms, Age Rating & Regions
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>([
    "Steam Windows",
  ]);
  const [ageIndex, setAgeIndex] = useState(2); // 12 anos
  const [ageDesc, setAgeDesc] = useState("Violência fantasiosa");
  const [regions, setRegions] = useState(
    "Brasil, Chile, Colômbia, México e Peru."
  );

  // Technical details
  const [developer, setDeveloper] = useState("");
  const [publisher, setPublisher] = useState("");
  const [releaseDate, setReleaseDate] = useState("");
  const [genre, setGenre] = useState("");
  const [languages, setLanguages] = useState("Português (BR), Inglês");

  // System requirements
  const [minReq, setMinReq] = useState(
    "SO: Windows 10 (64-bit)\nProcessador: Intel Core i5\nMemória: 8 GB de RAM\nArmazenamento: 15 GB"
  );
  const [recReq, setRecReq] = useState(
    "SO: Windows 11 (64-bit)\nProcessador: Intel Core i7\nMemória: 16 GB de RAM\nArmazenamento: 15 GB SSD"
  );

  // Related products
  const [relatedIds, setRelatedIds] = useState<string[]>([]);

  const togglePlatform = (plat: string) => {
    setSelectedPlatforms((prev) =>
      prev.includes(plat) ? prev.filter((p) => p !== plat) : [...prev, plat]
    );
  };

  const toggleRelated = (id: string) => {
    setRelatedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setImage(reader.result);
        toast.success("Imagem carregada e ajustada ao formato 16:9!");
      }
    };
    reader.readAsDataURL(file);
  };

  const resetForm = () => {
    setEditingId(null);
    setProductType("jogo");
    setDeliveryType("DIGITAL");
    setName("");
    setCategory("Jogos");
    setPrice("");
    setOriginalPrice("");
    setImage("");
    setDescription("");
    setFeatured(false);
    setSelectedPlatforms(["Steam Windows"]);
    setAgeIndex(2);
    setAgeDesc("Violência fantasiosa");
    setRegions("Brasil, Chile, Colômbia, México e Peru.");
    setDeveloper("");
    setPublisher("");
    setReleaseDate("");
    setGenre("");
    setLanguages("Português (BR), Inglês");
    setMinReq(
      "SO: Windows 10 (64-bit)\nProcessador: Intel Core i5\nMemória: 8 GB de RAM\nArmazenamento: 15 GB"
    );
    setRecReq(
      "SO: Windows 11 (64-bit)\nProcessador: Intel Core i7\nMemória: 16 GB de RAM\nArmazenamento: 15 GB SSD"
    );
    setRelatedIds([]);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleStartEdit = (product: Product) => {
    setEditingId(product.id);
    setProductType(product.productType ?? "jogo");
    setDeliveryType(product.deliveryType ?? "DIGITAL");
    setName(product.name);
    setCategory(product.category);
    setPrice(String(product.price));
    setOriginalPrice(product.originalPrice ? String(product.originalPrice) : "");
    setImage(product.image);
    setDescription(product.description);
    setFeatured(Boolean(product.featured));
    setSelectedPlatforms(
      product.platform.split(" • ").map((p) => p.trim()).filter(Boolean)
    );
    const foundAgeIdx = AGE_RATINGS.findIndex(
      (r) => r.age === product.ageRating.age
    );
    setAgeIndex(foundAgeIdx >= 0 ? foundAgeIdx : 2);
    setAgeDesc(product.ageRating.description);
    setRegions(product.regions);
    setDeveloper(product.technicalDetails.developer);
    setPublisher(product.technicalDetails.publisher);
    setReleaseDate(product.technicalDetails.releaseDate);
    setGenre(product.technicalDetails.genre);
    setLanguages(product.technicalDetails.languages);
    setMinReq(product.systemRequirements.minimum.join("\n"));
    setRecReq(product.systemRequirements.recommended.join("\n"));
    setRelatedIds(product.relatedIds ?? []);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    const numericPrice = parseFloat(price.replace(",", "."));
    if (!name.trim() || isNaN(numericPrice) || numericPrice <= 0) {
      toast.error("Informe um nome válido e um preço maior que zero.");
      return;
    }

    const numericOriginal = originalPrice
      ? parseFloat(originalPrice.replace(",", "."))
      : undefined;

    const existingProduct = editingId
      ? products.find((p) => p.id === editingId)
      : undefined;

    const slug = name
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");

    const selectedAge = AGE_RATINGS[ageIndex] ?? AGE_RATINGS[2];

    const productPayload: Product = {
      id: existingProduct ? existingProduct.id : `${slug}-${Date.now()}`,
      slug: existingProduct
        ? existingProduct.slug
        : `${slug}-${Date.now().toString().slice(-4)}`,
      name: name.trim(),
      productType,
      deliveryType,
      category,
      price: numericPrice,
      originalPrice:
        numericOriginal && !isNaN(numericOriginal) ? numericOriginal : undefined,
      image: image.trim() || "/fortnite/02016.png",
      gallery: [image.trim() || "/fortnite/02016.png"],
      description:
        description.trim() ||
        "Jogo digital com entrega imediata na plataforma Mejor.",
      platform:
        selectedPlatforms.length > 0
          ? selectedPlatforms.join(" • ")
          : "Steam Windows",
      ageRating: {
        label: selectedAge.label,
        age: selectedAge.age,
        color: selectedAge.color,
        description: ageDesc.trim() || "Violência fantasiosa",
      },
      regions: regions.trim() || "Brasil, América Latina.",
      rating: existingProduct?.rating ?? 5,
      featured,
      relatedIds: relatedIds.length > 0 ? relatedIds : undefined,
      technicalDetails: {
        developer: developer.trim() || "Studio Partner",
        publisher: publisher.trim() || "MEJOR Publishing",
        releaseDate: releaseDate.trim() || "2026",
        genre: genre.trim() || category,
        languages: languages.trim() || "Português (BR), Inglês",
      },
      systemRequirements: {
        minimum: minReq
          .split("\n")
          .map((l) => l.trim())
          .filter(Boolean),
        recommended: recReq
          .split("\n")
          .map((l) => l.trim())
          .filter(Boolean),
      },
      reviews: existingProduct?.reviews ?? [],
    };

    if (existingProduct) {
      updateProduct(productPayload);
    } else {
      addProduct(productPayload);
    }

    resetForm();
  };

  const activeCurrency =
    gameCurrencies.find((c) => c.slug === selectedCurrencySlug) ??
    gameCurrencies[0];

  const resetPackForm = () => {
    setEditingPackId(null);
    setPackName("");
    setPackPrice("");
    setPackImage("");
  };

  const handleSavePack = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeCurrency) return;
    const numericPrice = parseFloat(packPrice.replace(",", "."));
    if (!packName.trim() || isNaN(numericPrice) || numericPrice <= 0) {
      toast.error("Informe o nome do pacote e um preço válido.");
      return;
    }

    const existingPack = editingPackId
      ? activeCurrency.packs.find((p) => p.id === editingPackId)
      : undefined;

    const payload: Product = {
      id: existingPack
        ? existingPack.id
        : `${activeCurrency.slug}-${Date.now()}`,
      slug: existingPack
        ? existingPack.slug
        : `${activeCurrency.slug}-${Date.now().toString().slice(-4)}`,
      name: packName.trim(),
      category: "Moedas",
      price: numericPrice,
      image: packImage.trim() || activeCurrency.banner || "/fortnite/7eec4.png",
      description: `Pacote digital de ${packName.trim()} para ${activeCurrency.gameName}.`,
      platform: `${activeCurrency.gameName} / Digital`,
      ageRating: {
        label: "Classificação Indicativa: LIVRE",
        age: "L",
        color: "#16a34a",
        description: "Código digital",
      },
      regions: "Brasil",
      rating: 5,
      technicalDetails: {
        developer: activeCurrency.gameName,
        publisher: activeCurrency.gameName,
        releaseDate: "2026",
        genre: "Moeda Virtual",
        languages: "Português (BR)",
      },
      systemRequirements: {
        minimum: [`Conta ${activeCurrency.gameName} ativa`],
        recommended: [`Conta ${activeCurrency.gameName} ativa`],
      },
      reviews: [],
    };

    if (existingPack) {
      updateCurrencyPack(activeCurrency.slug, payload);
    } else {
      addCurrencyPack(activeCurrency.slug, payload);
    }
    resetPackForm();
  };

  const handleCreateGameCurrency = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGameName.trim() || !newCurrencyLabel.trim()) {
      toast.error("Informe o nome do jogo e o nome da moeda.");
      return;
    }
    const slug = newGameName
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");

    if (gameCurrencies.some((g) => g.slug === slug)) {
      toast.error("Esse jogo já possui uma aba de moedas.");
      return;
    }

    addGameCurrency({
      slug,
      gameName: newGameName.trim(),
      currencyName: newCurrencyLabel.trim(),
      logo: "/fortnite/f91ff.png",
      banner: "/fortnite/49b1c.png",
      packs: [],
    });
    setSelectedCurrencySlug(slug);
    setNewGameName("");
    setNewCurrencyLabel("");
  };

  const totalRevenue = orders.reduce((acc, o) => acc + o.total, 0);
  const averageTicket = orders.length > 0 ? totalRevenue / orders.length : 0;

  const handleUpdateOrderStatus = async (code: string, status: string) => {
    setAdminOrders((prev) =>
      (prev ?? orders).map((o) => (o.id === code ? { ...o, status } : o))
    );
    try {
      await fetch("/api/admin/orders", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code, status }),
      });
      toast.success(`Pedido ${code} atualizado para ${status}.`);
    } catch {
      toast.error("Erro ao atualizar status.");
    }
  };

  const handleToggleUserAdmin = async (id: string, isAdmin: boolean) => {
    setCustomers((prev) =>
      prev.map((c) => (c.id === id ? { ...c, isAdmin } : c))
    );
    try {
      const res = await fetch("/api/admin/users", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, isAdmin }),
      });
      if (res.ok) {
        toast.success(
          isAdmin ? "Usuário promovido a Admin!" : "Permissão de Admin removida."
        );
      }
    } catch {
      toast.error("Erro ao atualizar permissão.");
    }
  };

  if (!user.isAdmin) {
    return (
      <main className="flex min-h-screen flex-col bg-[#071615] text-white">
        <Header />
        <section className="mx-auto flex max-w-lg flex-1 flex-col items-center justify-center px-4 py-20 text-center">
          <Lock size={48} className="text-[#eab308]" />
          <h1 className="mt-4 text-3xl font-extrabold">Acesso restrito</h1>
          <p className="mt-2 text-sm text-white/90">
            Esta área é exclusiva para administradores da loja MEJOR.
          </p>
          <div className="mt-6 flex gap-3">
            <Link
              href="/"
              className="rounded-md bg-[#eab308] px-6 py-3 font-bold text-[#071615]"
            >
              Voltar à loja
            </Link>
            <Link
              href="/login"
              className="rounded-md bg-[#0f2927] px-6 py-3 font-bold text-white"
            >
              Entrar
            </Link>
          </div>
        </section>
        <Footer />
      </main>
    );
  }

  return (
    <main className="flex min-h-screen flex-col bg-[#071615] text-white">
      <Header />

      <section className="mx-auto w-full max-w-[1440px] flex-1 px-4 py-10">
        <div className="mb-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-md bg-[#0f2927] px-4 py-2 text-sm font-bold text-white transition hover:bg-[#eab308] hover:text-[#071615]"
          >
            <ArrowLeft size={16} /> Voltar para a página inicial
          </Link>
        </div>

        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-extrabold">Painel Administrativo</h1>
            <p className="mt-1 text-sm text-white/85">
              Gerencie jogos, serviços, categorias e moedas de jogos da vitrine.
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5 rounded-lg bg-[#0f2927] p-1.5">
            {[
              { id: "dashboard", label: "Visão Geral", icon: BarChart3 },
              { id: "jogos", label: "Produtos", icon: Gamepad2 },
              { id: "moedas", label: "Moedas", icon: Coins },
              { id: "pedidos", label: `Pedidos (${orders.length})`, icon: Package },
              { id: "clientes", label: `Clientes (${customers.length})`, icon: Users },
              { id: "marketing", label: "Marketing", icon: Megaphone },
              { id: "config", label: "Configurações", icon: Settings },
            ].map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() =>
                    setActiveTab(tab.id as typeof activeTab)
                  }
                  className={`flex items-center gap-1.5 rounded-md px-3 py-2 text-xs font-bold transition sm:text-sm ${
                    activeTab === tab.id
                      ? "bg-[#eab308] text-[#071615]"
                      : "text-white hover:bg-[#071615]/40"
                  }`}
                >
                  <Icon size={15} /> {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {activeTab === "dashboard" ? (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-xl font-bold text-[#eab308]">
                Indicadores principais (KPIs)
              </h2>
              <div className="flex gap-1.5 rounded-md bg-[#0f2927] p-1 text-xs font-bold">
                {(["hoje", "7d", "30d", "todos"] as const).map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setPeriod(p)}
                    className={`rounded px-3 py-1.5 uppercase transition ${
                      period === p
                        ? "bg-[#eab308] text-[#071615]"
                        : "text-white/80 hover:text-white"
                    }`}
                  >
                    {p === "todos" ? "Todo período" : p}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-xl bg-[#0f2927] p-5 shadow-lg">
                <p className="text-xs font-semibold uppercase text-white/85">
                  Receita Total
                </p>
                <p className="mt-1 text-3xl font-extrabold text-[#4ade80]">
                  {formatPrice(totalRevenue)}
                </p>
              </div>
              <div className="rounded-xl bg-[#0f2927] p-5 shadow-lg">
                <p className="text-xs font-semibold uppercase text-white/85">
                  Pedidos
                </p>
                <p className="mt-1 text-3xl font-extrabold text-[#eab308]">
                  {orders.length}
                </p>
              </div>
              <div className="rounded-xl bg-[#0f2927] p-5 shadow-lg">
                <p className="text-xs font-semibold uppercase text-white/85">
                  Ticket Médio
                </p>
                <p className="mt-1 text-3xl font-extrabold text-white">
                  {formatPrice(averageTicket)}
                </p>
              </div>
              <div className="rounded-xl bg-[#0f2927] p-5 shadow-lg">
                <p className="text-xs font-semibold uppercase text-white/85">
                  Clientes / Produtos
                </p>
                <p className="mt-1 text-3xl font-extrabold text-white">
                  {customers.length}{" "}
                  <span className="text-base font-normal text-white/80">
                    / {products.length} itens
                  </span>
                </p>
              </div>
            </div>

            <AdminCharts products={products} orders={orders} />

            <div className="grid gap-6 lg:grid-cols-2">
              <div className="rounded-xl bg-[#0f2927] p-6 shadow-xl">
                <h3 className="mb-4 text-lg font-bold text-[#eab308]">
                  Últimos pedidos
                </h3>
                {orders.length === 0 ? (
                  <p className="text-sm text-white/85">
                    Nenhum pedido registrado ainda.
                  </p>
                ) : (
                  <div className="space-y-2.5">
                    {orders.slice(0, 5).map((o) => (
                      <div
                        key={o.id}
                        className="flex items-center justify-between rounded-lg bg-[#071615] px-4 py-3 text-sm"
                      >
                        <div>
                          <p className="font-bold text-[#eab308]">{o.id}</p>
                          <p className="text-xs text-white/85">
                            {o.customerName || "Cliente"} • {o.date}
                          </p>
                        </div>
                        <span className="font-extrabold text-[#4ade80]">
                          {formatPrice(o.total)}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="rounded-xl bg-[#0f2927] p-6 shadow-xl">
                <h3 className="mb-4 text-lg font-bold text-[#eab308]">
                  Resumo da loja
                </h3>
                <ul className="space-y-3 text-sm text-white/90">
                  <li className="flex justify-between rounded-lg bg-[#071615] px-4 py-3">
                    <span>Categorias ativas</span>
                    <strong className="text-[#eab308]">{categories.length}</strong>
                  </li>
                  <li className="flex justify-between rounded-lg bg-[#071615] px-4 py-3">
                    <span>Jogos de moedas cadastrados</span>
                    <strong className="text-[#eab308]">
                      {gameCurrencies.length}
                    </strong>
                  </li>
                  <li className="flex justify-between rounded-lg bg-[#071615] px-4 py-3">
                    <span>Cupons promocionais ativos</span>
                    <strong className="text-[#eab308]">
                      {coupons.filter((c) => c.active).length}
                    </strong>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        ) : activeTab === "clientes" ? (
          <div className="rounded-xl bg-[#0f2927] p-6 shadow-xl">
            <h2 className="mb-4 text-xl font-bold text-[#eab308]">
              Clientes e Permissões ({customers.length})
            </h2>
            {customers.length === 0 ? (
              <p className="py-8 text-center text-sm text-white/85">
                Nenhum cliente encontrado no banco de dados.
              </p>
            ) : (
              <div className="space-y-3">
                {customers.map((c) => (
                  <div
                    key={c.id}
                    className="flex flex-wrap items-center justify-between gap-4 rounded-lg bg-[#071615] p-4"
                  >
                    <div className="flex items-center gap-3">
                      <div className="grid size-10 place-items-center rounded-full bg-[#0f2927] font-bold text-[#eab308]">
                        {c.displayName.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <p className="font-bold text-white">
                          {c.fullName}{" "}
                          {c.isAdmin && (
                            <span className="ml-1 rounded bg-[#eab308] px-2 py-0.5 text-[10px] font-extrabold text-[#071615]">
                              ADMIN
                            </span>
                          )}
                        </p>
                        <p className="text-xs text-white/85">
                          {c.email} • {c.ordersCount} pedido(s) • Cadastro:{" "}
                          {c.createdAt}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="text-sm font-bold text-[#eab308]">
                        {formatPrice(c.balance)}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleToggleUserAdmin(c.id, !c.isAdmin)}
                        className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-bold transition ${
                          c.isAdmin
                            ? "bg-red-600/80 text-white hover:bg-red-600"
                            : "bg-[#0f2927] text-[#eab308] hover:bg-[#eab308] hover:text-[#071615]"
                        }`}
                      >
                        <ShieldCheck size={14} />
                        {c.isAdmin ? "Remover Admin" : "Tornar Admin"}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : activeTab === "marketing" ? (
          <div className="grid gap-6 lg:grid-cols-[380px_1fr]">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const code = couponCode.trim().toUpperCase();
                const discount = Number(couponDiscount);
                if (!code || isNaN(discount) || discount <= 0 || discount > 90) {
                  toast.error("Informe um código e desconto entre 1% e 90%.");
                  return;
                }
                setCoupons((prev) => [...prev, { code, discount, active: true }]);
                setCouponCode("");
                toast.success(`Cupom ${code} criado!`);
              }}
              className="h-fit space-y-4 rounded-xl bg-[#0f2927] p-6 shadow-xl"
            >
              <h2 className="text-xl font-bold text-[#eab308]">
                Criar cupom de desconto
              </h2>
              <input
                placeholder="Código (ex: PROMO15)"
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value)}
                className="h-11 w-full rounded-md bg-[#071615] px-3 text-sm uppercase outline-none ring-1 ring-white/10 focus:ring-[#eab308]"
              />
              <input
                type="number"
                min={1}
                max={90}
                placeholder="Desconto (%)"
                value={couponDiscount}
                onChange={(e) => setCouponDiscount(e.target.value)}
                className="h-11 w-full rounded-md bg-[#071615] px-3 text-sm outline-none ring-1 ring-white/10 focus:ring-[#eab308]"
              />
              <button
                type="submit"
                className="flex h-11 w-full items-center justify-center gap-2 rounded-md bg-[#eab308] font-extrabold text-[#071615]"
              >
                <Plus size={16} /> Criar cupom
              </button>
            </form>

            <div className="rounded-xl bg-[#0f2927] p-6 shadow-xl">
              <h2 className="mb-4 text-xl font-bold text-[#eab308]">
                Cupons cadastrados ({coupons.length})
              </h2>
              <div className="space-y-3">
                {coupons.map((c) => (
                  <div
                    key={c.code}
                    className="flex items-center justify-between rounded-lg bg-[#071615] p-4"
                  >
                    <div>
                      <p className="font-mono text-lg font-extrabold text-[#eab308]">
                        {c.code}
                      </p>
                      <p className="text-xs text-white/90">
                        {c.discount}% de desconto •{" "}
                        {c.active ? "Ativo" : "Pausado"}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          setCoupons((prev) =>
                            prev.map((item) =>
                              item.code === c.code
                                ? { ...item, active: !item.active }
                                : item
                            )
                          )
                        }
                        className="rounded-md bg-[#0f2927] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#0d3b37]"
                      >
                        {c.active ? "Pausar" : "Ativar"}
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setCoupons((prev) =>
                            prev.filter((item) => item.code !== c.code)
                          )
                        }
                        className="grid size-8 place-items-center rounded-md bg-white/10 hover:bg-red-600"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : activeTab === "config" ? (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              updateHomeConfig(layoutDraft);
              toast.success("Configurações gerais e layout salvos!");
            }}
            className="max-w-3xl space-y-6 rounded-xl bg-[#0f2927] p-6 shadow-xl"
          >
            <h2 className="text-xl font-bold text-[#eab308]">
              Personalizar textos da Página Inicial (Home)
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="text-sm font-semibold">
                Título: Vistos recentemente
                <input
                  value={layoutDraft.recentTitle}
                  onChange={(e) =>
                    setLayoutDraft({ ...layoutDraft, recentTitle: e.target.value })
                  }
                  className="mt-1.5 h-11 w-full rounded-md bg-[#071615] px-3 text-sm outline-none ring-1 ring-white/10 focus:ring-[#eab308]"
                />
              </label>
              <label className="text-sm font-semibold">
                Título: Escolhas para você
                <input
                  value={layoutDraft.forYouTitle}
                  onChange={(e) =>
                    setLayoutDraft({ ...layoutDraft, forYouTitle: e.target.value })
                  }
                  className="mt-1.5 h-11 w-full rounded-md bg-[#071615] px-3 text-sm outline-none ring-1 ring-white/10 focus:ring-[#eab308]"
                />
              </label>
              <label className="text-sm font-semibold">
                Título: Ofertas
                <input
                  value={layoutDraft.dealsTitle}
                  onChange={(e) =>
                    setLayoutDraft({ ...layoutDraft, dealsTitle: e.target.value })
                  }
                  className="mt-1.5 h-11 w-full rounded-md bg-[#071615] px-3 text-sm outline-none ring-1 ring-white/10 focus:ring-[#eab308]"
                />
              </label>
              <label className="text-sm font-semibold">
                Título: Principais Escolhas
                <input
                  value={layoutDraft.topPicksTitle}
                  onChange={(e) =>
                    setLayoutDraft({
                      ...layoutDraft,
                      topPicksTitle: e.target.value,
                    })
                  }
                  className="mt-1.5 h-11 w-full rounded-md bg-[#071615] px-3 text-sm outline-none ring-1 ring-white/10 focus:ring-[#eab308]"
                />
              </label>
              <label className="text-sm font-semibold sm:col-span-2">
                Título: Moedas de Jogos
                <input
                  value={layoutDraft.currenciesTitle}
                  onChange={(e) =>
                    setLayoutDraft({
                      ...layoutDraft,
                      currenciesTitle: e.target.value,
                    })
                  }
                  className="mt-1.5 h-11 w-full rounded-md bg-[#071615] px-3 text-sm outline-none ring-1 ring-white/10 focus:ring-[#eab308]"
                />
              </label>
            </div>

            <hr className="border-white/15" />

            <h2 className="text-xl font-bold text-[#eab308]">
              Configurações gerais da loja
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="text-sm font-semibold">
                Nome da loja
                <input
                  value={storeSettings.storeName}
                  onChange={(e) =>
                    setStoreSettings({
                      ...storeSettings,
                      storeName: e.target.value,
                    })
                  }
                  className="mt-1.5 h-11 w-full rounded-md bg-[#071615] px-3 text-sm outline-none ring-1 ring-white/10 focus:ring-[#eab308]"
                />
              </label>
              <label className="text-sm font-semibold">
                E-mail de suporte
                <input
                  value={storeSettings.supportEmail}
                  onChange={(e) =>
                    setStoreSettings({
                      ...storeSettings,
                      supportEmail: e.target.value,
                    })
                  }
                  className="mt-1.5 h-11 w-full rounded-md bg-[#071615] px-3 text-sm outline-none ring-1 ring-white/10 focus:ring-[#eab308]"
                />
              </label>
            </div>

            <div>
              <p className="mb-2 flex items-center gap-2 text-sm font-bold text-[#eab308]">
                <CreditCard size={16} /> Meios de pagamento ativos
              </p>
              <div className="grid gap-2 sm:grid-cols-2">
                {(
                  [
                    ["pixEnabled", "Pix (Aprovação imediata)"],
                    ["cardEnabled", "Cartão de Crédito"],
                    ["boletoEnabled", "Boleto Bancário"],
                    ["walletEnabled", "Saldo na Carteira MEJOR"],
                  ] as const
                ).map(([key, label]) => (
                  <label
                    key={key}
                    className="flex cursor-pointer items-center gap-2.5 rounded-md bg-[#071615] px-3 py-2.5 text-sm"
                  >
                    <input
                      type="checkbox"
                      checked={storeSettings[key]}
                      onChange={(e) =>
                        setStoreSettings({
                          ...storeSettings,
                          [key]: e.target.checked,
                        })
                      }
                      className="size-4 accent-[#eab308]"
                    />
                    {label}
                  </label>
                ))}
              </div>
            </div>

            <label className="block text-sm font-semibold">
              Política de reembolso e troca
              <textarea
                rows={3}
                value={storeSettings.refundPolicy}
                onChange={(e) =>
                  setStoreSettings({
                    ...storeSettings,
                    refundPolicy: e.target.value,
                  })
                }
                className="mt-1.5 w-full rounded-md bg-[#071615] p-3 text-sm outline-none ring-1 ring-white/10 focus:ring-[#eab308]"
              />
            </label>

            <button
              type="submit"
              className="h-11 rounded-md bg-[#eab308] px-6 font-extrabold text-[#071615] transition hover:brightness-110"
            >
              Salvar configurações
            </button>
          </form>
        ) : activeTab === "pedidos" ? (
          <div className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-xl bg-[#0f2927] p-5 shadow-lg">
                <p className="text-xs font-semibold uppercase tracking-wider text-white/85">
                  Total de pedidos
                </p>
                <p className="mt-1 text-3xl font-extrabold text-[#eab308]">
                  {orders.length}
                </p>
              </div>
              <div className="rounded-xl bg-[#0f2927] p-5 shadow-lg">
                <p className="text-xs font-semibold uppercase tracking-wider text-white/85">
                  Faturamento total
                </p>
                <p className="mt-1 text-3xl font-extrabold text-[#4ade80]">
                  {formatPrice(
                    orders.reduce((acc, order) => acc + order.total, 0)
                  )}
                </p>
              </div>
              <div className="rounded-xl bg-[#0f2927] p-5 shadow-lg">
                <p className="text-xs font-semibold uppercase tracking-wider text-white/85">
                  Itens vendidos
                </p>
                <p className="mt-1 text-3xl font-extrabold text-white">
                  {orders.reduce(
                    (acc, order) =>
                      acc +
                      order.items.reduce((sum, item) => sum + item.quantity, 0),
                    0
                  )}
                </p>
              </div>
            </div>

            <div className="rounded-xl bg-[#0f2927] p-6 shadow-xl">
              <h2 className="mb-4 text-xl font-bold text-[#eab308]">
                Histórico de Pedidos dos Clientes
              </h2>
              {orders.length === 0 ? (
                <p className="py-8 text-center text-sm text-white/85">
                  Nenhum pedido foi realizado ainda.
                </p>
              ) : (
                <div className="space-y-4">
                  {orders.map((order) => (
                    <div
                      key={order.id}
                      className="rounded-lg bg-[#071615] p-4 shadow"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-3">
                        <div className="flex items-center gap-3">
                          <div className="grid size-10 place-items-center rounded-full bg-[#0f2927] text-[#eab308]">
                            <User size={18} />
                          </div>
                          <div>
                            <p className="font-bold text-white">
                              {order.customerName || "Cliente Mejor"}
                            </p>
                            <p className="text-xs text-white/85">
                              {order.customerEmail || "sem-email@mejor.com"}
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-extrabold text-[#eab308]">
                            {order.id}
                          </p>
                          <p className="text-xs text-white/85">{order.date}</p>
                        </div>
                      </div>

                      <div className="mt-3 space-y-1.5 text-sm">
                        {order.items.map((item, idx) => (
                          <div
                            key={idx}
                            className="flex items-center justify-between text-white/90"
                          >
                            <span>
                              {item.quantity}x {item.name}
                            </span>
                            <span className="font-semibold">
                              {formatPrice(item.price * item.quantity)}
                            </span>
                          </div>
                        ))}
                      </div>

                      <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-3 font-extrabold">
                        <select
                          value={order.status ?? "PAID"}
                          onChange={(e) =>
                            handleUpdateOrderStatus(order.id, e.target.value)
                          }
                          className="rounded-md bg-[#0f2927] px-3 py-1.5 text-xs font-bold text-[#eab308] outline-none"
                        >
                          <option value="PENDING">Pendente</option>
                          <option value="PAID">Pago</option>
                          <option value="DELIVERED">Entregue</option>
                          <option value="CANCELED">Cancelado</option>
                          <option value="REFUNDED">Reembolsado</option>
                        </select>
                        <span className="text-lg text-[#eab308]">
                          {formatPrice(order.total)}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        ) : activeTab === "moedas" ? (
          <div className="grid gap-8 lg:grid-cols-[380px_1fr]">
            <div className="space-y-6">
              {/* Selecionar jogo */}
              <div className="rounded-xl bg-[#0f2927] p-6 shadow-xl">
                <h2 className="mb-3 text-lg font-bold text-[#eab308]">
                  Selecionar jogo
                </h2>
                <div className="flex flex-wrap gap-2">
                  {gameCurrencies.map((gc) => (
                    <button
                      key={gc.slug}
                      type="button"
                      onClick={() => {
                        setSelectedCurrencySlug(gc.slug);
                        resetPackForm();
                      }}
                      className={`rounded-md px-3 py-1.5 text-xs font-bold transition ${
                        activeCurrency?.slug === gc.slug
                          ? "bg-[#eab308] text-[#071615]"
                          : "bg-[#071615] text-white hover:bg-[#071615]/70"
                      }`}
                    >
                      {gc.gameName} ({gc.currencyName})
                    </button>
                  ))}
                </div>
              </div>

              {/* Criar nova moeda de jogo */}
              <form
                onSubmit={handleCreateGameCurrency}
                className="space-y-3 rounded-xl bg-[#0f2927] p-6 shadow-xl"
              >
                <h2 className="text-lg font-bold text-[#eab308]">
                  Adicionar novo jogo de moedas
                </h2>
                <input
                  placeholder="Nome do jogo (ex: Call of Duty)"
                  value={newGameName}
                  onChange={(e) => setNewGameName(e.target.value)}
                  className="h-11 w-full rounded-md bg-[#071615] px-3 text-sm outline-none ring-1 ring-white/10 focus:ring-[#eab308]"
                />
                <input
                  placeholder="Nome da moeda (ex: COD Points)"
                  value={newCurrencyLabel}
                  onChange={(e) => setNewCurrencyLabel(e.target.value)}
                  className="h-11 w-full rounded-md bg-[#071615] px-3 text-sm outline-none ring-1 ring-white/10 focus:ring-[#eab308]"
                />
                <button
                  type="submit"
                  className="flex h-11 w-full items-center justify-center gap-2 rounded-md bg-[#eab308] text-sm font-extrabold text-[#071615] transition hover:brightness-110"
                >
                  <Plus size={16} /> Criar moeda de jogo
                </button>
              </form>
            </div>

            {activeCurrency && (
              <div className="space-y-6">
                {/* Form de pacote */}
                <form
                  onSubmit={handleSavePack}
                  className="space-y-4 rounded-xl bg-[#0f2927] p-6 shadow-xl"
                >
                  <h2 className="text-xl font-bold text-[#eab308]">
                    {editingPackId ? "Editar pacote" : "Adicionar pacote"} —{" "}
                    {activeCurrency.gameName} ({activeCurrency.currencyName})
                  </h2>
                  <div className="grid gap-3 sm:grid-cols-3">
                    <input
                      placeholder={`Nome (ex: 1.000 ${activeCurrency.currencyName})`}
                      value={packName}
                      onChange={(e) => setPackName(e.target.value)}
                      className="h-11 w-full rounded-md bg-[#071615] px-3 text-sm outline-none ring-1 ring-white/10 focus:ring-[#eab308]"
                    />
                    <input
                      placeholder="Preço (ex: 49.90)"
                      value={packPrice}
                      onChange={(e) => setPackPrice(e.target.value)}
                      className="h-11 w-full rounded-md bg-[#071615] px-3 text-sm outline-none ring-1 ring-white/10 focus:ring-[#eab308]"
                    />
                    <input
                      placeholder="URL da imagem (opcional)"
                      value={packImage}
                      onChange={(e) => setPackImage(e.target.value)}
                      className="h-11 w-full rounded-md bg-[#071615] px-3 text-sm outline-none ring-1 ring-white/10 focus:ring-[#eab308]"
                    />
                  </div>
                  <div className="flex gap-3">
                    <button
                      type="submit"
                      className="flex h-11 items-center gap-2 rounded-md bg-[#eab308] px-6 text-sm font-extrabold text-[#071615] transition hover:brightness-110"
                    >
                      {editingPackId ? <Pencil size={16} /> : <Plus size={16} />}
                      {editingPackId ? "Salvar pacote" : "Adicionar pacote"}
                    </button>
                    {editingPackId && (
                      <button
                        type="button"
                        onClick={resetPackForm}
                        className="flex h-11 items-center gap-1.5 rounded-md bg-[#071615] px-4 text-sm font-bold text-white transition hover:bg-red-600"
                      >
                        <X size={15} /> Cancelar
                      </button>
                    )}
                  </div>
                </form>

                {/* Lista de pacotes */}
                <div className="rounded-xl bg-[#0f2927] p-6 shadow-xl">
                  <h3 className="mb-4 text-lg font-bold">
                    Pacotes de {activeCurrency.gameName} (
                    {activeCurrency.packs.length})
                  </h3>
                  {activeCurrency.packs.length === 0 ? (
                    <p className="text-sm text-white/85">
                      Nenhum pacote cadastrado ainda para este jogo.
                    </p>
                  ) : (
                    <div className="space-y-3">
                      {activeCurrency.packs.map((pack) => (
                        <div
                          key={pack.id}
                          className="flex items-center gap-4 rounded-lg bg-[#071615] p-3"
                        >
                          <img
                            src={pack.image}
                            alt={pack.name}
                            className="h-12 w-16 rounded object-cover"
                          />
                          <div className="min-w-0 flex-1">
                            <p className="truncate font-bold">{pack.name}</p>
                            <p className="text-xs font-bold text-[#eab308]">
                              {formatPrice(pack.price)}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              setEditingPackId(pack.id);
                              setPackName(pack.name);
                              setPackPrice(String(pack.price));
                              setPackImage(pack.image);
                            }}
                            aria-label={`Editar ${pack.name}`}
                            className="grid size-9 place-items-center rounded-md bg-white/10 text-[#eab308] transition hover:bg-[#eab308] hover:text-[#071615]"
                          >
                            <Pencil size={15} />
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              if (editingPackId === pack.id) resetPackForm();
                              deleteCurrencyPack(activeCurrency.slug, pack.id);
                            }}
                            aria-label={`Remover ${pack.name}`}
                            className="grid size-9 place-items-center rounded-md bg-white/10 text-white/80 transition hover:bg-red-600 hover:text-white"
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        ) : (
        <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <form
            onSubmit={handleCreate}
            className="space-y-6 rounded-xl bg-[#0f2927] p-6 shadow-xl"
          >
            {/* 1. Informações Básicas + Categoria */}
            <div>
              <h2 className="mb-3 text-lg font-bold text-[#eab308]">
                1. Informações básicas e Categoria
              </h2>
              <div className="space-y-3">
                <div>
                  <p className="mb-2 text-xs font-semibold text-white/80">
                    Tipo de item:
                  </p>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setProductType("jogo")}
                      className={`rounded-md px-4 py-1.5 text-xs font-bold transition ${
                        productType === "jogo"
                          ? "bg-[#eab308] text-[#071615]"
                          : "bg-[#071615] text-white hover:bg-[#071615]/70"
                      }`}
                    >
                      Jogo
                    </button>
                    <button
                      type="button"
                      onClick={() => setProductType("servico")}
                      className={`rounded-md px-4 py-1.5 text-xs font-bold transition ${
                        productType === "servico"
                          ? "bg-[#eab308] text-[#071615]"
                          : "bg-[#071615] text-white hover:bg-[#071615]/70"
                      }`}
                    >
                      Serviço
                    </button>
                  </div>
                </div>

                <div>
                  <p className="mb-2 text-xs font-semibold text-white/80">
                    Tipo de entrega:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => setDeliveryType("DIGITAL")}
                      className={`rounded-md px-3.5 py-1.5 text-xs font-bold transition ${
                        deliveryType === "DIGITAL"
                          ? "bg-[#eab308] text-[#071615]"
                          : "bg-[#071615] text-white hover:bg-[#071615]/70"
                      }`}
                    >
                      Digital (sem frete)
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeliveryType("PHYSICAL")}
                      className={`rounded-md px-3.5 py-1.5 text-xs font-bold transition ${
                        deliveryType === "PHYSICAL"
                          ? "bg-[#eab308] text-[#071615]"
                          : "bg-[#071615] text-white hover:bg-[#071615]/70"
                      }`}
                    >
                      Entrega Física (calcula frete)
                    </button>
                  </div>
                </div>

                <input
                  placeholder={
                    productType === "servico"
                      ? "Nome do serviço * (ex: Xbox Game Pass 1 Mês)"
                      : "Nome do jogo *"
                  }
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="h-11 w-full rounded-md bg-[#071615] px-3 text-sm outline-none ring-1 ring-white/10 focus:ring-[#eab308]"
                />

                <div>
                  <p className="mb-2 text-xs font-semibold text-white/80">
                    Categoria:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {categories.map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setCategory(cat)}
                        className={`rounded-md px-3.5 py-1.5 text-xs font-bold transition ${
                          category === cat
                            ? "bg-[#eab308] text-[#071615]"
                            : "bg-[#071615] text-white hover:bg-[#071615]/70"
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <input
                    placeholder="Preço atual * (ex: 47.99)"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    className="h-11 w-full rounded-md bg-[#071615] px-3 text-sm outline-none ring-1 ring-white/10 focus:ring-[#eab308]"
                  />
                  <input
                    placeholder="Preço antigo (opcional)"
                    value={originalPrice}
                    onChange={(e) => setOriginalPrice(e.target.value)}
                    className="h-11 w-full rounded-md bg-[#071615] px-3 text-sm outline-none ring-1 ring-white/10 focus:ring-[#eab308]"
                  />
                </div>

                <textarea
                  rows={3}
                  placeholder="Descrição completa do jogo"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full rounded-md bg-[#071615] p-3 text-sm outline-none ring-1 ring-white/10 focus:ring-[#eab308]"
                />

                <label className="flex cursor-pointer items-center gap-2 text-xs font-semibold text-white/90">
                  <input
                    type="checkbox"
                    checked={featured}
                    onChange={(e) => setFeatured(e.target.checked)}
                    className="size-4 accent-[#eab308]"
                  />
                  Destacar este jogo no carrossel da página principal
                </label>
              </div>
            </div>

            {/* 2. Imagem adaptada (16:9) */}
            <div className="border-t border-white/15 pt-5">
              <h2 className="mb-3 text-lg font-bold text-[#eab308]">
                2. Capa do jogo (ajustada automaticamente em 16:9)
              </h2>
              <div className="grid gap-4 sm:grid-cols-[1fr_180px]">
                <div className="space-y-2.5">
                  <input
                    placeholder="URL da imagem (ex: /fortnite/02016.png)"
                    value={image}
                    onChange={(e) => setImage(e.target.value)}
                    className="h-11 w-full rounded-md bg-[#071615] px-3 text-sm outline-none ring-1 ring-white/10 focus:ring-[#eab308]"
                  />
                  <label className="flex h-10 cursor-pointer items-center justify-center gap-2 rounded-md border border-dashed border-[#eab308]/60 bg-[#071615]/50 text-xs font-bold text-[#eab308] transition hover:bg-[#071615]">
                    <Upload size={15} />
                    Enviar imagem do computador
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                  </label>
                </div>
                <div className="flex aspect-video w-full items-center justify-center overflow-hidden rounded-md bg-[#071615] ring-1 ring-white/20">
                  {image ? (
                    <img
                      src={image}
                      alt="Prévia da capa"
                      className="h-full w-full object-cover object-center"
                    />
                  ) : (
                    <span className="px-2 text-center text-[11px] text-white/90">
                      Nenhuma imagem selecionada
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* 3. Plataformas, Classificação Indicativa e Regiões */}
            <div className="border-t border-white/15 pt-5">
              <h2 className="mb-3 text-lg font-bold text-[#eab308]">
                3. Plataformas, Classificação e Regiões
              </h2>

              <p className="mb-2 text-xs font-semibold text-white/80">
                Plataformas disponíveis:
              </p>
              <div className="mb-4 flex flex-wrap gap-2">
                {PLATFORMS.map((plat) => (
                  <button
                    key={plat}
                    type="button"
                    onClick={() => togglePlatform(plat)}
                    className={`rounded-md px-3 py-1.5 text-xs font-semibold transition ${
                      selectedPlatforms.includes(plat)
                        ? "bg-[#eab308] text-[#071615]"
                        : "bg-[#071615] text-white/80 hover:text-white"
                    }`}
                  >
                    {plat}
                  </button>
                ))}
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <select
                  value={ageIndex}
                  onChange={(e) => setAgeIndex(Number(e.target.value))}
                  className="h-11 w-full rounded-md bg-[#071615] px-3 text-sm outline-none ring-1 ring-white/10 focus:ring-[#eab308]"
                >
                  {AGE_RATINGS.map((r, idx) => (
                    <option key={r.age} value={idx}>
                      {r.label}
                    </option>
                  ))}
                </select>
                <input
                  placeholder="Descrição da classificação (ex: Violência)"
                  value={ageDesc}
                  onChange={(e) => setAgeDesc(e.target.value)}
                  className="h-11 w-full rounded-md bg-[#071615] px-3 text-sm outline-none ring-1 ring-white/10 focus:ring-[#eab308]"
                />
              </div>

              <div className="mt-3">
                <p className="mb-2 text-xs font-semibold text-white/80">
                  Regiões disponíveis (selecione Global para aparecer em todas):
                </p>
                <div className="mb-2 flex flex-wrap gap-1.5">
                  {["Global", "Brasil", "Estados Unidos", "Europa", "Latam", "Ásia"].map(
                    (reg) => {
                      const active = regions
                        .toLowerCase()
                        .includes(reg.toLowerCase());
                      return (
                        <button
                          key={reg}
                          type="button"
                          onClick={() => {
                            if (reg === "Global") {
                              setRegions("Global");
                              return;
                            }
                            const current = regions
                              .split(",")
                              .map((r) => r.trim())
                              .filter((r) => r && r.toLowerCase() !== "global");
                            const next = current.some(
                              (r) => r.toLowerCase() === reg.toLowerCase()
                            )
                              ? current.filter(
                                  (r) => r.toLowerCase() !== reg.toLowerCase()
                                )
                              : [...current, reg];
                            setRegions(next.length > 0 ? next.join(", ") : "Global");
                          }}
                          className={`rounded-md px-3 py-1 text-xs font-bold transition ${
                            active
                              ? "bg-[#eab308] text-[#071615]"
                              : "bg-[#071615] text-white/85 hover:text-white"
                          }`}
                        >
                          {reg}
                        </button>
                      );
                    }
                  )}
                </div>
                <input
                  placeholder="Regiões disponíveis"
                  value={regions}
                  onChange={(e) => setRegions(e.target.value)}
                  className="h-11 w-full rounded-md bg-[#071615] px-3 text-sm outline-none ring-1 ring-white/10 focus:ring-[#eab308]"
                />
              </div>
            </div>

            {/* 4. Detalhes Técnicos */}
            <div className="border-t border-white/15 pt-5">
              <h2 className="mb-3 text-lg font-bold text-[#eab308]">
                4. Detalhes técnicos
              </h2>
              <div className="grid gap-3 sm:grid-cols-2">
                <input
                  placeholder="Desenvolvedor (ex: Team Cherry)"
                  value={developer}
                  onChange={(e) => setDeveloper(e.target.value)}
                  className="h-11 w-full rounded-md bg-[#071615] px-3 text-sm outline-none ring-1 ring-white/10 focus:ring-[#eab308]"
                />
                <input
                  placeholder="Publicadora"
                  value={publisher}
                  onChange={(e) => setPublisher(e.target.value)}
                  className="h-11 w-full rounded-md bg-[#071615] px-3 text-sm outline-none ring-1 ring-white/10 focus:ring-[#eab308]"
                />
                <input
                  placeholder="Data de lançamento (ex: 24/02/2026)"
                  value={releaseDate}
                  onChange={(e) => setReleaseDate(e.target.value)}
                  className="h-11 w-full rounded-md bg-[#071615] px-3 text-sm outline-none ring-1 ring-white/10 focus:ring-[#eab308]"
                />
                <input
                  placeholder="Gênero (ex: Metroidvania, Ação)"
                  value={genre}
                  onChange={(e) => setGenre(e.target.value)}
                  className="h-11 w-full rounded-md bg-[#071615] px-3 text-sm outline-none ring-1 ring-white/10 focus:ring-[#eab308]"
                />
              </div>
              <input
                placeholder="Idiomas disponíveis"
                value={languages}
                onChange={(e) => setLanguages(e.target.value)}
                className="mt-3 h-11 w-full rounded-md bg-[#071615] px-3 text-sm outline-none ring-1 ring-white/10 focus:ring-[#eab308]"
              />
            </div>

            {/* 5. Requisitos de Sistema */}
            <div className="border-t border-white/15 pt-5">
              <h2 className="mb-3 text-lg font-bold text-[#eab308]">
                5. Requisitos de Sistema (um por linha)
              </h2>
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-white/80">
                    Mínimos
                  </label>
                  <textarea
                    rows={4}
                    value={minReq}
                    onChange={(e) => setMinReq(e.target.value)}
                    className="w-full rounded-md bg-[#071615] p-3 text-xs outline-none ring-1 ring-white/10 focus:ring-[#eab308]"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-white/80">
                    Recomendados
                  </label>
                  <textarea
                    rows={4}
                    value={recReq}
                    onChange={(e) => setRecReq(e.target.value)}
                    className="w-full rounded-md bg-[#071615] p-3 text-xs outline-none ring-1 ring-white/10 focus:ring-[#eab308]"
                  />
                </div>
              </div>
            </div>

            {/* 6. Produtos Relacionados */}
            {products.length > 0 && (
              <div className="border-t border-white/15 pt-5">
                <h2 className="mb-2 text-lg font-bold text-[#eab308]">
                  6. Produtos Relacionados ({relatedIds.length} selecionados)
                </h2>
                <div className="flex max-h-36 flex-wrap gap-2 overflow-y-auto rounded-md bg-[#071615]/60 p-3">
                  {products.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => toggleRelated(p.id)}
                      className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                        relatedIds.includes(p.id)
                          ? "bg-[#eab308] text-[#071615]"
                          : "bg-[#0f2927] text-white/85 hover:bg-[#0d3b37]"
                      }`}
                    >
                      {p.name}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="flex gap-3">
              <button
                type="submit"
                className="flex h-12 flex-1 items-center justify-center gap-2 rounded-md bg-[#eab308] font-extrabold text-[#071615] transition hover:brightness-110"
              >
                {editingId ? <Pencil size={18} /> : <Plus size={18} />}
                {editingId ? "Salvar alterações" : "Cadastrar jogo completo"}
              </button>
              {editingId && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="flex h-12 items-center justify-center gap-1.5 rounded-md bg-[#071615] px-4 text-sm font-bold text-white transition hover:bg-red-600"
                >
                  <X size={16} /> Cancelar
                </button>
              )}
            </div>
          </form>

          {/* Right column: Categories Manager + Catalog List */}
          <div className="space-y-6">
            <div className="rounded-xl bg-[#0f2927] p-6 shadow-xl">
              <h2 className="mb-3 text-xl font-bold text-[#eab308]">
                Gerenciar Categorias ({categories.length})
              </h2>
              <div className="flex gap-2">
                <input
                  placeholder="Nova categoria (ex: Corrida, Indie...)"
                  value={newCategoryName}
                  onChange={(e) => setNewCategoryName(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      addCategory(newCategoryName);
                      setNewCategoryName("");
                    }
                  }}
                  className="h-10 flex-1 rounded-md bg-[#071615] px-3 text-sm outline-none ring-1 ring-white/10 focus:ring-[#eab308]"
                />
                <button
                  type="button"
                  onClick={() => {
                    addCategory(newCategoryName);
                    setNewCategoryName("");
                  }}
                  className="flex h-10 items-center gap-1 rounded-md bg-[#eab308] px-4 text-xs font-extrabold text-[#071615] transition hover:brightness-110"
                >
                  <Plus size={15} /> Criar
                </button>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {categories.map((cat) => (
                  <span
                    key={cat}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#071615] px-3 py-1 text-xs font-bold text-white"
                  >
                    {cat}
                    {categories.length > 1 && (
                      <button
                        type="button"
                        onClick={() => deleteCategory(cat)}
                        aria-label={`Remover categoria ${cat}`}
                        className="text-white/80 transition hover:text-red-400"
                      >
                        <X size={13} />
                      </button>
                    )}
                  </span>
                ))}
              </div>
            </div>

            <div className="h-fit rounded-xl bg-[#0f2927] p-6 shadow-xl">
              <h2 className="mb-4 text-xl font-bold">
                Jogos cadastrados ({products.length})
              </h2>
              <div className="max-h-[720px] space-y-3 overflow-y-auto pr-1">
              {products.map((product) => (
                <div
                  key={product.id}
                  className="flex items-center gap-4 rounded-lg bg-[#071615] p-3"
                >
                  <div className="aspect-video w-24 shrink-0 overflow-hidden rounded bg-black/30">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-bold">{product.name}</p>
                    <p className="text-xs text-white/80">
                      {product.productType === "servico" ? "Serviço" : "Jogo"} •{" "}
                      {product.category} •{" "}
                      <span className="font-bold text-[#eab308]">
                        {formatPrice(product.price)}
                      </span>
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleStartEdit(product)}
                    aria-label={`Editar ${product.name}`}
                    className="grid size-9 place-items-center rounded-md bg-white/10 text-[#eab308] transition hover:bg-[#eab308] hover:text-[#071615]"
                  >
                    <Pencil size={16} />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (editingId === product.id) resetForm();
                      deleteProduct(product.id);
                    }}
                    aria-label={`Remover ${product.name}`}
                    className="grid size-9 place-items-center rounded-md bg-white/10 text-white/80 transition hover:bg-red-600 hover:text-white"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
            </div>
            </div>
          </div>
        </div>
        )}
      </section>

      <Footer />
    </main>
  );
}
