"use client";

import { useRef, useState } from "react";
import {
  Coins,
  Gamepad2,
  Package,
  Pencil,
  Plus,
  Trash2,
  Upload,
  User,
  X,
} from "lucide-react";
import toast from "react-hot-toast";
import { Header } from "@/app/components/layout/Header";
import { Footer } from "@/app/components/layout/Footer";
import { formatPrice, Product } from "@/lib/catalog";
import { useStore } from "@/context/StoreContext";

const PLATFORMS = [
  "Steam Windows",
  "Epic Games",
  "PlayStation 5",
  "Xbox Series X|S",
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

export default function AdminPage() {
  const {
    products,
    categories,
    gameCurrencies,
    orders,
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

  const [activeTab, setActiveTab] = useState<"jogos" | "moedas" | "pedidos">(
    "jogos"
  );
  const [newCategoryName, setNewCategoryName] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [productType, setProductType] = useState<"jogo" | "servico">("jogo");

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

  return (
    <main className="flex min-h-screen flex-col bg-[#002c2b] text-white">
      <Header />

      <section className="mx-auto w-full max-w-[1440px] flex-1 px-4 py-10">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-extrabold">Painel Administrativo</h1>
            <p className="mt-1 text-sm text-white/70">
              Gerencie jogos, serviços, categorias e moedas de jogos da vitrine.
            </p>
          </div>

          <div className="flex gap-2 rounded-lg bg-[#076461] p-1.5">
            <button
              type="button"
              onClick={() => setActiveTab("jogos")}
              className={`flex items-center gap-2 rounded-md px-4 py-2 text-sm font-bold transition ${
                activeTab === "jogos"
                  ? "bg-[#ffbc11] text-[#002c2b]"
                  : "text-white hover:bg-[#002c2b]/40"
              }`}
            >
              <Gamepad2 size={16} /> Jogos & Serviços
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("moedas")}
              className={`flex items-center gap-2 rounded-md px-4 py-2 text-sm font-bold transition ${
                activeTab === "moedas"
                  ? "bg-[#ffbc11] text-[#002c2b]"
                  : "text-white hover:bg-[#002c2b]/40"
              }`}
            >
              <Coins size={16} /> Moedas de Jogos
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("pedidos")}
              className={`flex items-center gap-2 rounded-md px-4 py-2 text-sm font-bold transition ${
                activeTab === "pedidos"
                  ? "bg-[#ffbc11] text-[#002c2b]"
                  : "text-white hover:bg-[#002c2b]/40"
              }`}
            >
              <Package size={16} /> Pedidos ({orders.length})
            </button>
          </div>
        </div>

        {activeTab === "pedidos" ? (
          <div className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-xl bg-[#076461] p-5 shadow-lg">
                <p className="text-xs font-semibold uppercase tracking-wider text-white/70">
                  Total de pedidos
                </p>
                <p className="mt-1 text-3xl font-extrabold text-[#ffbc11]">
                  {orders.length}
                </p>
              </div>
              <div className="rounded-xl bg-[#076461] p-5 shadow-lg">
                <p className="text-xs font-semibold uppercase tracking-wider text-white/70">
                  Faturamento total
                </p>
                <p className="mt-1 text-3xl font-extrabold text-[#4ade80]">
                  {formatPrice(
                    orders.reduce((acc, order) => acc + order.total, 0)
                  )}
                </p>
              </div>
              <div className="rounded-xl bg-[#076461] p-5 shadow-lg">
                <p className="text-xs font-semibold uppercase tracking-wider text-white/70">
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

            <div className="rounded-xl bg-[#076461] p-6 shadow-xl">
              <h2 className="mb-4 text-xl font-bold text-[#ffbc11]">
                Histórico de Pedidos dos Clientes
              </h2>
              {orders.length === 0 ? (
                <p className="py-8 text-center text-sm text-white/70">
                  Nenhum pedido foi realizado ainda.
                </p>
              ) : (
                <div className="space-y-4">
                  {orders.map((order) => (
                    <div
                      key={order.id}
                      className="rounded-lg bg-[#002c2b] p-4 shadow"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-3">
                        <div className="flex items-center gap-3">
                          <div className="grid size-10 place-items-center rounded-full bg-[#076461] text-[#ffbc11]">
                            <User size={18} />
                          </div>
                          <div>
                            <p className="font-bold text-white">
                              {order.customerName || "Cliente Mejor"}
                            </p>
                            <p className="text-xs text-white/65">
                              {order.customerEmail || "sem-email@mejor.com"}
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-extrabold text-[#ffbc11]">
                            {order.id}
                          </p>
                          <p className="text-xs text-white/65">{order.date}</p>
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

                      <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-3 font-extrabold">
                        <span className="text-xs uppercase tracking-wider text-[#4ade80]">
                          Pago • Entregue
                        </span>
                        <span className="text-lg text-[#ffbc11]">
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
              <div className="rounded-xl bg-[#076461] p-6 shadow-xl">
                <h2 className="mb-3 text-lg font-bold text-[#ffbc11]">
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
                          ? "bg-[#ffbc11] text-[#002c2b]"
                          : "bg-[#002c2b] text-white hover:bg-[#002c2b]/70"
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
                className="space-y-3 rounded-xl bg-[#076461] p-6 shadow-xl"
              >
                <h2 className="text-lg font-bold text-[#ffbc11]">
                  Adicionar novo jogo de moedas
                </h2>
                <input
                  placeholder="Nome do jogo (ex: Call of Duty)"
                  value={newGameName}
                  onChange={(e) => setNewGameName(e.target.value)}
                  className="h-11 w-full rounded-md bg-[#002c2b] px-3 text-sm outline-none ring-1 ring-white/10 focus:ring-[#ffbc11]"
                />
                <input
                  placeholder="Nome da moeda (ex: COD Points)"
                  value={newCurrencyLabel}
                  onChange={(e) => setNewCurrencyLabel(e.target.value)}
                  className="h-11 w-full rounded-md bg-[#002c2b] px-3 text-sm outline-none ring-1 ring-white/10 focus:ring-[#ffbc11]"
                />
                <button
                  type="submit"
                  className="flex h-11 w-full items-center justify-center gap-2 rounded-md bg-[#ffbc11] text-sm font-extrabold text-[#002c2b] transition hover:brightness-110"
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
                  className="space-y-4 rounded-xl bg-[#076461] p-6 shadow-xl"
                >
                  <h2 className="text-xl font-bold text-[#ffbc11]">
                    {editingPackId ? "Editar pacote" : "Adicionar pacote"} —{" "}
                    {activeCurrency.gameName} ({activeCurrency.currencyName})
                  </h2>
                  <div className="grid gap-3 sm:grid-cols-3">
                    <input
                      placeholder={`Nome (ex: 1.000 ${activeCurrency.currencyName})`}
                      value={packName}
                      onChange={(e) => setPackName(e.target.value)}
                      className="h-11 w-full rounded-md bg-[#002c2b] px-3 text-sm outline-none ring-1 ring-white/10 focus:ring-[#ffbc11]"
                    />
                    <input
                      placeholder="Preço (ex: 49.90)"
                      value={packPrice}
                      onChange={(e) => setPackPrice(e.target.value)}
                      className="h-11 w-full rounded-md bg-[#002c2b] px-3 text-sm outline-none ring-1 ring-white/10 focus:ring-[#ffbc11]"
                    />
                    <input
                      placeholder="URL da imagem (opcional)"
                      value={packImage}
                      onChange={(e) => setPackImage(e.target.value)}
                      className="h-11 w-full rounded-md bg-[#002c2b] px-3 text-sm outline-none ring-1 ring-white/10 focus:ring-[#ffbc11]"
                    />
                  </div>
                  <div className="flex gap-3">
                    <button
                      type="submit"
                      className="flex h-11 items-center gap-2 rounded-md bg-[#ffbc11] px-6 text-sm font-extrabold text-[#002c2b] transition hover:brightness-110"
                    >
                      {editingPackId ? <Pencil size={16} /> : <Plus size={16} />}
                      {editingPackId ? "Salvar pacote" : "Adicionar pacote"}
                    </button>
                    {editingPackId && (
                      <button
                        type="button"
                        onClick={resetPackForm}
                        className="flex h-11 items-center gap-1.5 rounded-md bg-[#002c2b] px-4 text-sm font-bold text-white transition hover:bg-red-600"
                      >
                        <X size={15} /> Cancelar
                      </button>
                    )}
                  </div>
                </form>

                {/* Lista de pacotes */}
                <div className="rounded-xl bg-[#076461] p-6 shadow-xl">
                  <h3 className="mb-4 text-lg font-bold">
                    Pacotes de {activeCurrency.gameName} (
                    {activeCurrency.packs.length})
                  </h3>
                  {activeCurrency.packs.length === 0 ? (
                    <p className="text-sm text-white/70">
                      Nenhum pacote cadastrado ainda para este jogo.
                    </p>
                  ) : (
                    <div className="space-y-3">
                      {activeCurrency.packs.map((pack) => (
                        <div
                          key={pack.id}
                          className="flex items-center gap-4 rounded-lg bg-[#002c2b] p-3"
                        >
                          <img
                            src={pack.image}
                            alt={pack.name}
                            className="h-12 w-16 rounded object-cover"
                          />
                          <div className="min-w-0 flex-1">
                            <p className="truncate font-bold">{pack.name}</p>
                            <p className="text-xs font-bold text-[#ffbc11]">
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
                            className="grid size-9 place-items-center rounded-md bg-white/10 text-[#ffbc11] transition hover:bg-[#ffbc11] hover:text-[#002c2b]"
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
            className="space-y-6 rounded-xl bg-[#076461] p-6 shadow-xl"
          >
            {/* 1. Informações Básicas + Categoria */}
            <div>
              <h2 className="mb-3 text-lg font-bold text-[#ffbc11]">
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
                          ? "bg-[#ffbc11] text-[#002c2b]"
                          : "bg-[#002c2b] text-white hover:bg-[#002c2b]/70"
                      }`}
                    >
                      Jogo
                    </button>
                    <button
                      type="button"
                      onClick={() => setProductType("servico")}
                      className={`rounded-md px-4 py-1.5 text-xs font-bold transition ${
                        productType === "servico"
                          ? "bg-[#ffbc11] text-[#002c2b]"
                          : "bg-[#002c2b] text-white hover:bg-[#002c2b]/70"
                      }`}
                    >
                      Serviço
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
                  className="h-11 w-full rounded-md bg-[#002c2b] px-3 text-sm outline-none ring-1 ring-white/10 focus:ring-[#ffbc11]"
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
                            ? "bg-[#ffbc11] text-[#002c2b]"
                            : "bg-[#002c2b] text-white hover:bg-[#002c2b]/70"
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
                    className="h-11 w-full rounded-md bg-[#002c2b] px-3 text-sm outline-none ring-1 ring-white/10 focus:ring-[#ffbc11]"
                  />
                  <input
                    placeholder="Preço antigo (opcional)"
                    value={originalPrice}
                    onChange={(e) => setOriginalPrice(e.target.value)}
                    className="h-11 w-full rounded-md bg-[#002c2b] px-3 text-sm outline-none ring-1 ring-white/10 focus:ring-[#ffbc11]"
                  />
                </div>

                <textarea
                  rows={3}
                  placeholder="Descrição completa do jogo"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full rounded-md bg-[#002c2b] p-3 text-sm outline-none ring-1 ring-white/10 focus:ring-[#ffbc11]"
                />

                <label className="flex cursor-pointer items-center gap-2 text-xs font-semibold text-white/90">
                  <input
                    type="checkbox"
                    checked={featured}
                    onChange={(e) => setFeatured(e.target.checked)}
                    className="size-4 accent-[#ffbc11]"
                  />
                  Destacar este jogo no carrossel da página principal
                </label>
              </div>
            </div>

            {/* 2. Imagem adaptada (16:9) */}
            <div className="border-t border-white/15 pt-5">
              <h2 className="mb-3 text-lg font-bold text-[#ffbc11]">
                2. Capa do jogo (ajustada automaticamente em 16:9)
              </h2>
              <div className="grid gap-4 sm:grid-cols-[1fr_180px]">
                <div className="space-y-2.5">
                  <input
                    placeholder="URL da imagem (ex: /fortnite/02016.png)"
                    value={image}
                    onChange={(e) => setImage(e.target.value)}
                    className="h-11 w-full rounded-md bg-[#002c2b] px-3 text-sm outline-none ring-1 ring-white/10 focus:ring-[#ffbc11]"
                  />
                  <label className="flex h-10 cursor-pointer items-center justify-center gap-2 rounded-md border border-dashed border-[#ffbc11]/60 bg-[#002c2b]/50 text-xs font-bold text-[#ffbc11] transition hover:bg-[#002c2b]">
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
                <div className="flex aspect-video w-full items-center justify-center overflow-hidden rounded-md bg-[#002c2b] ring-1 ring-white/20">
                  {image ? (
                    <img
                      src={image}
                      alt="Prévia da capa"
                      className="h-full w-full object-cover object-center"
                    />
                  ) : (
                    <span className="px-2 text-center text-[11px] text-white/50">
                      Nenhuma imagem selecionada
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* 3. Plataformas, Classificação Indicativa e Regiões */}
            <div className="border-t border-white/15 pt-5">
              <h2 className="mb-3 text-lg font-bold text-[#ffbc11]">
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
                        ? "bg-[#ffbc11] text-[#002c2b]"
                        : "bg-[#002c2b] text-white/80 hover:text-white"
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
                  className="h-11 w-full rounded-md bg-[#002c2b] px-3 text-sm outline-none ring-1 ring-white/10 focus:ring-[#ffbc11]"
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
                  className="h-11 w-full rounded-md bg-[#002c2b] px-3 text-sm outline-none ring-1 ring-white/10 focus:ring-[#ffbc11]"
                />
              </div>

              <input
                placeholder="Regiões disponíveis"
                value={regions}
                onChange={(e) => setRegions(e.target.value)}
                className="mt-3 h-11 w-full rounded-md bg-[#002c2b] px-3 text-sm outline-none ring-1 ring-white/10 focus:ring-[#ffbc11]"
              />
            </div>

            {/* 4. Detalhes Técnicos */}
            <div className="border-t border-white/15 pt-5">
              <h2 className="mb-3 text-lg font-bold text-[#ffbc11]">
                4. Detalhes técnicos
              </h2>
              <div className="grid gap-3 sm:grid-cols-2">
                <input
                  placeholder="Desenvolvedor (ex: Team Cherry)"
                  value={developer}
                  onChange={(e) => setDeveloper(e.target.value)}
                  className="h-11 w-full rounded-md bg-[#002c2b] px-3 text-sm outline-none ring-1 ring-white/10 focus:ring-[#ffbc11]"
                />
                <input
                  placeholder="Publicadora"
                  value={publisher}
                  onChange={(e) => setPublisher(e.target.value)}
                  className="h-11 w-full rounded-md bg-[#002c2b] px-3 text-sm outline-none ring-1 ring-white/10 focus:ring-[#ffbc11]"
                />
                <input
                  placeholder="Data de lançamento (ex: 24/02/2026)"
                  value={releaseDate}
                  onChange={(e) => setReleaseDate(e.target.value)}
                  className="h-11 w-full rounded-md bg-[#002c2b] px-3 text-sm outline-none ring-1 ring-white/10 focus:ring-[#ffbc11]"
                />
                <input
                  placeholder="Gênero (ex: Metroidvania, Ação)"
                  value={genre}
                  onChange={(e) => setGenre(e.target.value)}
                  className="h-11 w-full rounded-md bg-[#002c2b] px-3 text-sm outline-none ring-1 ring-white/10 focus:ring-[#ffbc11]"
                />
              </div>
              <input
                placeholder="Idiomas disponíveis"
                value={languages}
                onChange={(e) => setLanguages(e.target.value)}
                className="mt-3 h-11 w-full rounded-md bg-[#002c2b] px-3 text-sm outline-none ring-1 ring-white/10 focus:ring-[#ffbc11]"
              />
            </div>

            {/* 5. Requisitos de Sistema */}
            <div className="border-t border-white/15 pt-5">
              <h2 className="mb-3 text-lg font-bold text-[#ffbc11]">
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
                    className="w-full rounded-md bg-[#002c2b] p-3 text-xs outline-none ring-1 ring-white/10 focus:ring-[#ffbc11]"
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
                    className="w-full rounded-md bg-[#002c2b] p-3 text-xs outline-none ring-1 ring-white/10 focus:ring-[#ffbc11]"
                  />
                </div>
              </div>
            </div>

            {/* 6. Produtos Relacionados */}
            {products.length > 0 && (
              <div className="border-t border-white/15 pt-5">
                <h2 className="mb-2 text-lg font-bold text-[#ffbc11]">
                  6. Produtos Relacionados ({relatedIds.length} selecionados)
                </h2>
                <div className="flex max-h-36 flex-wrap gap-2 overflow-y-auto rounded-md bg-[#002c2b]/60 p-3">
                  {products.map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => toggleRelated(p.id)}
                      className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                        relatedIds.includes(p.id)
                          ? "bg-[#ffbc11] text-[#002c2b]"
                          : "bg-[#076461] text-white/85 hover:bg-[#0a837f]"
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
                className="flex h-12 flex-1 items-center justify-center gap-2 rounded-md bg-[#ffbc11] font-extrabold text-[#002c2b] transition hover:brightness-110"
              >
                {editingId ? <Pencil size={18} /> : <Plus size={18} />}
                {editingId ? "Salvar alterações" : "Cadastrar jogo completo"}
              </button>
              {editingId && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="flex h-12 items-center justify-center gap-1.5 rounded-md bg-[#002c2b] px-4 text-sm font-bold text-white transition hover:bg-red-600"
                >
                  <X size={16} /> Cancelar
                </button>
              )}
            </div>
          </form>

          {/* Right column: Categories Manager + Catalog List */}
          <div className="space-y-6">
            <div className="rounded-xl bg-[#076461] p-6 shadow-xl">
              <h2 className="mb-3 text-xl font-bold text-[#ffbc11]">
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
                  className="h-10 flex-1 rounded-md bg-[#002c2b] px-3 text-sm outline-none ring-1 ring-white/10 focus:ring-[#ffbc11]"
                />
                <button
                  type="button"
                  onClick={() => {
                    addCategory(newCategoryName);
                    setNewCategoryName("");
                  }}
                  className="flex h-10 items-center gap-1 rounded-md bg-[#ffbc11] px-4 text-xs font-extrabold text-[#002c2b] transition hover:brightness-110"
                >
                  <Plus size={15} /> Criar
                </button>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {categories.map((cat) => (
                  <span
                    key={cat}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#002c2b] px-3 py-1 text-xs font-bold text-white"
                  >
                    {cat}
                    {categories.length > 1 && (
                      <button
                        type="button"
                        onClick={() => deleteCategory(cat)}
                        aria-label={`Remover categoria ${cat}`}
                        className="text-white/60 transition hover:text-red-400"
                      >
                        <X size={13} />
                      </button>
                    )}
                  </span>
                ))}
              </div>
            </div>

            <div className="h-fit rounded-xl bg-[#076461] p-6 shadow-xl">
              <h2 className="mb-4 text-xl font-bold">
                Jogos cadastrados ({products.length})
              </h2>
              <div className="max-h-[720px] space-y-3 overflow-y-auto pr-1">
              {products.map((product) => (
                <div
                  key={product.id}
                  className="flex items-center gap-4 rounded-lg bg-[#002c2b] p-3"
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
                    <p className="text-xs text-white/60">
                      {product.productType === "servico" ? "Serviço" : "Jogo"} •{" "}
                      {product.category} •{" "}
                      <span className="font-bold text-[#ffbc11]">
                        {formatPrice(product.price)}
                      </span>
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleStartEdit(product)}
                    aria-label={`Editar ${product.name}`}
                    className="grid size-9 place-items-center rounded-md bg-white/10 text-[#ffbc11] transition hover:bg-[#ffbc11] hover:text-[#002c2b]"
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
