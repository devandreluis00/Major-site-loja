"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ChevronDown,
  DollarSign,
  Globe2,
  Menu,
  Search,
  ShoppingCart,
  Star,
  User,
  X,
} from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatPrice } from "@/lib/catalog";

interface HeaderProps {
  searchQuery?: string;
  onSearchChange?: (value: string) => void;
}

const REGIONS = ["Brasil", "Estados Unidos", "Europa", "Latam"];
const LANGUAGES = ["Português BRA", "Inglês", "Espanhol", "Italiano"];
const CURRENCIES = [
  "Real BRA (R$)",
  "Dólar Americano ($)",
  "Euro (€)",
  "Peso Argentino (ARS)",
];

export function Header({ searchQuery, onSearchChange }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [walletOpen, setWalletOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [activePrefList, setActivePrefList] = useState<
    "region" | "language" | "currency" | null
  >(null);
  const [localQuery, setLocalQuery] = useState(searchQuery ?? "");
  const router = useRouter();
  const {
    cartCount,
    user,
    preferences,
    addBalance,
    logout,
    updatePreferences,
  } = useStore();

  const currentQuery = searchQuery !== undefined ? searchQuery : localQuery;

  const handleInputChange = (value: string) => {
    setLocalQuery(value);
    onSearchChange?.(value);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!onSearchChange) {
      const q = currentQuery.trim();
      router.push(q ? `/produtos?q=${encodeURIComponent(q)}` : "/produtos");
    }
  };

  const closeAllPopovers = () => {
    setMenuOpen(false);
    setWalletOpen(false);
    setLangOpen(false);
    setActivePrefList(null);
  };

  const navLinks = [
    { label: "Início", href: "/" },
    { label: "Todos os Jogos", href: "/produtos" },
    { label: "Moedas de Jogos", href: "/moedas/fortnite" },
    { label: "Carrinho", href: "/carrinho" },
    { label: "Meus Pedidos", href: "/pedidos" },
    { label: "Meu Perfil", href: "/perfil" },
    { label: "Suporte", href: "/suporte" },
    ...(!user.loggedIn
      ? [
          { label: "Entrar", href: "/login" },
          { label: "Criar Conta", href: "/registrar" },
        ]
      : []),
  ];

  return (
    <>
      <header className="sticky top-0 z-40 h-20 bg-[#0a837f] shadow-lg">
        <div className="mx-auto flex h-full max-w-[1920px] items-center gap-3 px-4 xl:px-10">
          <button
            type="button"
            onClick={() => {
              setWalletOpen(false);
              setLangOpen(false);
              setMenuOpen((open) => !open);
            }}
            className="grid size-11 shrink-0 place-items-center rounded-md transition hover:bg-black/15"
            aria-label="Abrir menu"
          >
            {menuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>

          <Link href="/" className="flex shrink-0 items-center gap-1.5">
            <img
              src="/fortnite/f91ff.png"
              alt="Logo Mejor"
              className="size-11 object-contain"
            />
            <span className="text-2xl font-extrabold tracking-wider text-[#ffbc11] sm:text-3xl">
              MEJOR
            </span>
          </Link>

          <form
            onSubmit={handleSearchSubmit}
            className="mx-auto hidden h-11 w-full max-w-[560px] items-center rounded-md bg-[#002c2b]/90 px-4 ring-1 ring-white/15 focus-within:ring-[#ffbc11] lg:flex"
          >
            <input
              value={currentQuery}
              onChange={(event) => handleInputChange(event.target.value)}
              placeholder="O que você está procurando hoje?"
              className="w-full bg-transparent text-sm text-white outline-none placeholder:text-[#ffbc11]/70"
            />
            <button
              type="submit"
              aria-label="Buscar"
              className="ml-2 text-[#ffbc11] transition hover:scale-110"
            >
              <Search size={18} />
            </button>
          </form>

          <div className="relative ml-auto flex items-center gap-2 sm:gap-3 lg:ml-0">
            {/* Language / Region / Currency Selector */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  setWalletOpen(false);
                  setLangOpen((open) => !open);
                  setActivePrefList(null);
                }}
                title={`${preferences.region} • ${preferences.language} • ${preferences.currency}`}
                className="flex items-center gap-1 rounded-md px-2 py-2 text-black/85 transition hover:bg-black/15"
                aria-label="Selecionar idioma, região e moeda"
              >
                <Globe2 size={24} />
                <ChevronDown size={15} />
              </button>

              {langOpen && (
                <div className="absolute right-0 top-14 z-50 w-72 rounded-xl border border-[#ffbc11]/60 bg-[#055a56] p-4 text-white shadow-2xl">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="text-base font-bold leading-snug">
                        Atualize suas configurações
                      </h3>
                      <p className="mt-1 text-xs font-semibold text-[#ffbc11]">
                        Defina sua região, idioma e moeda preferidos.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setLangOpen(false);
                        setActivePrefList(null);
                      }}
                      aria-label="Fechar configurações"
                      className="rounded p-1 text-black/80 transition hover:bg-black/15 hover:text-white"
                    >
                      <X size={18} />
                    </button>
                  </div>

                  <hr className="my-3 border-white/20" />

                  <div className="space-y-2.5 text-sm">
                    {/* Região */}
                    <div>
                      <button
                        type="button"
                        onClick={() =>
                          setActivePrefList((v) =>
                            v === "region" ? null : "region"
                          )
                        }
                        className="flex w-full items-start gap-2.5 rounded-md p-2 text-left transition hover:bg-[#076461]"
                      >
                        <Star
                          size={16}
                          className="mt-0.5 shrink-0 text-[#ffbc11]"
                        />
                        <div className="flex-1">
                          <p className="font-semibold text-white/90">Região:</p>
                          <p className="text-xs text-white/75">
                            {preferences.region}
                          </p>
                        </div>
                        <ChevronDown
                          size={15}
                          className={`mt-1 transition ${
                            activePrefList === "region" ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      {activePrefList === "region" && (
                        <div className="mt-1 overflow-hidden rounded-md bg-[#0a837f] shadow-inner">
                          {REGIONS.map((reg) => (
                            <button
                              key={reg}
                              type="button"
                              onClick={() => {
                                updatePreferences({ region: reg });
                                setActivePrefList(null);
                              }}
                              className={`block w-full px-4 py-2 text-left text-xs font-medium transition hover:bg-[#002c2b]/40 ${
                                preferences.region === reg
                                  ? "bg-[#002c2b]/35 font-bold text-[#ffbc11]"
                                  : "text-white"
                              }`}
                            >
                              {reg}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Idioma */}
                    <div>
                      <button
                        type="button"
                        onClick={() =>
                          setActivePrefList((v) =>
                            v === "language" ? null : "language"
                          )
                        }
                        className="flex w-full items-start gap-2.5 rounded-md p-2 text-left transition hover:bg-[#076461]"
                      >
                        <Star
                          size={16}
                          className="mt-0.5 shrink-0 text-[#ffbc11]"
                        />
                        <div className="flex-1">
                          <p className="font-semibold text-white/90">Idioma:</p>
                          <p className="text-xs text-white/75">
                            {preferences.language}
                          </p>
                        </div>
                        <ChevronDown
                          size={15}
                          className={`mt-1 transition ${
                            activePrefList === "language" ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      {activePrefList === "language" && (
                        <div className="mt-1 overflow-hidden rounded-md bg-[#0a837f] shadow-inner">
                          {LANGUAGES.map((lang) => (
                            <button
                              key={lang}
                              type="button"
                              onClick={() => {
                                updatePreferences({ language: lang });
                                setActivePrefList(null);
                              }}
                              className={`block w-full px-4 py-2 text-left text-xs font-medium transition hover:bg-[#002c2b]/40 ${
                                preferences.language === lang
                                  ? "bg-[#002c2b]/35 font-bold text-[#ffbc11]"
                                  : "text-white"
                              }`}
                            >
                              {lang}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Moeda */}
                    <div>
                      <button
                        type="button"
                        onClick={() =>
                          setActivePrefList((v) =>
                            v === "currency" ? null : "currency"
                          )
                        }
                        className="flex w-full items-start gap-2.5 rounded-md p-2 text-left transition hover:bg-[#076461]"
                      >
                        <Star
                          size={16}
                          className="mt-0.5 shrink-0 text-[#ffbc11]"
                        />
                        <div className="flex-1">
                          <p className="font-semibold text-white/90">Moeda:</p>
                          <p className="text-xs text-white/75">
                            {preferences.currency}
                          </p>
                        </div>
                        <ChevronDown
                          size={15}
                          className={`mt-1 transition ${
                            activePrefList === "currency" ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      {activePrefList === "currency" && (
                        <div className="mt-1 overflow-hidden rounded-md bg-[#0a837f] shadow-inner">
                          {CURRENCIES.map((cur) => (
                            <button
                              key={cur}
                              type="button"
                              onClick={() => {
                                updatePreferences({ currency: cur });
                                setActivePrefList(null);
                              }}
                              className={`block w-full px-4 py-2 text-left text-xs font-medium transition hover:bg-[#002c2b]/40 ${
                                preferences.currency === cur
                                  ? "bg-[#002c2b]/35 font-bold text-[#ffbc11]"
                                  : "text-white"
                              }`}
                            >
                              {cur}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Cart icon with notification dot (bolinha) */}
            <Link
              href="/carrinho"
              aria-label="Carrinho"
              className="relative grid size-11 place-items-center rounded-md transition hover:bg-black/15"
            >
              <ShoppingCart size={24} className="text-black/85" />
              {cartCount > 0 && (
                <span
                  title={`${cartCount} ${cartCount === 1 ? "item" : "itens"} no carrinho`}
                  className="absolute right-1.5 top-1.5 flex size-3.5 items-center justify-center rounded-full bg-[#ffbc11] ring-2 ring-[#0a837f]"
                />
              )}
            </Link>

            {/* Wallet ($) icon with mini-menu */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  setLangOpen(false);
                  setWalletOpen((open) => !open);
                }}
                aria-label="Abrir carteira"
                className="grid size-11 place-items-center rounded-md text-black/85 transition hover:bg-black/15"
              >
                <DollarSign size={24} strokeWidth={2.4} />
              </button>

              {walletOpen && (
                <div className="absolute right-0 top-14 z-50 w-72 overflow-hidden rounded-2xl border border-white/25 bg-[#055a56] text-white shadow-2xl">
                  {/* Top card: Avatar + Carteira + Saldo + X */}
                  <div className="relative flex items-center gap-3.5 border-b border-white/20 p-4">
                    <div className="grid size-12 shrink-0 place-items-center rounded-full bg-[#e6daf7] text-lg font-bold text-[#3b2e5a]">
                      {user.displayName.charAt(0).toUpperCase()}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-base font-bold text-white">Carteira</p>
                      <p className="text-sm text-white/85">
                        Saldo: {formatPrice(user.balance)}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setWalletOpen(false)}
                      aria-label="Fechar carteira"
                      className="self-start rounded p-1 text-black/80 transition hover:bg-black/15 hover:text-white"
                    >
                      <X size={18} />
                    </button>
                  </div>

                  {/* Action rows */}
                  <div className="divide-y divide-white/10 py-1">
                    <button
                      type="button"
                      onClick={() => addBalance(50)}
                      className="flex w-full items-center gap-3 px-4 py-3 text-left text-sm font-medium transition hover:bg-[#076461]"
                    >
                      <span className="grid size-6 place-items-center rounded-full border border-[#ffbc11] text-[#ffbc11]">
                        <Star size={12} className="fill-[#ffbc11]" />
                      </span>
                      <span className="flex-1">Adicionar Saldo (+R$ 50)</span>
                      <span className="text-xs text-[#ffbc11]">▶</span>
                    </button>

                    <Link
                      href="/perfil"
                      onClick={() => setWalletOpen(false)}
                      className="flex w-full items-center gap-3 px-4 py-3 text-left text-sm font-medium transition hover:bg-[#076461]"
                    >
                      <span className="grid size-6 place-items-center rounded-full border border-[#ffbc11] text-[#ffbc11]">
                        <Star size={12} className="fill-[#ffbc11]" />
                      </span>
                      <span className="flex-1 truncate">
                        Ver detalhes da conta...
                      </span>
                      <span className="text-xs text-[#ffbc11]">▶</span>
                    </Link>

                    <button
                      type="button"
                      onClick={() => {
                        logout();
                        setWalletOpen(false);
                        router.push("/login");
                      }}
                      className="flex w-full items-center gap-3 px-4 py-3 text-left text-sm font-medium transition hover:bg-[#076461]"
                    >
                      <span className="grid size-6 place-items-center rounded-full border border-[#ffbc11] text-[#ffbc11]">
                        <Star size={12} className="fill-[#ffbc11]" />
                      </span>
                      <span className="flex-1">Sair</span>
                      <span className="text-xs text-[#ffbc11]">▶</span>
                    </button>
                  </div>
                </div>
              )}
            </div>

            <Link
              href={user.loggedIn ? "/perfil" : "/login"}
              title={user.loggedIn ? user.displayName : "Entrar"}
              className="hidden size-10 place-items-center rounded-full border border-white/40 bg-[#002c2b]/40 transition hover:border-[#ffbc11] hover:text-[#ffbc11] sm:grid"
            >
              <User size={20} />
            </Link>
          </div>
        </div>
      </header>

      {(menuOpen || walletOpen || langOpen) && (
        <div
          className="fixed inset-0 z-30 bg-black/30"
          onClick={closeAllPopovers}
        />
      )}

      {menuOpen && (
        <nav className="fixed left-4 top-24 z-50 w-72 rounded-lg border border-white/15 bg-[#076461] p-3 shadow-2xl">
          <div className="mb-3 lg:hidden">
            <form
              onSubmit={(e) => {
                handleSearchSubmit(e);
                setMenuOpen(false);
              }}
              className="flex h-10 items-center rounded-md bg-[#002c2b] px-3"
            >
              <input
                value={currentQuery}
                onChange={(event) => handleInputChange(event.target.value)}
                placeholder="Buscar jogos..."
                className="w-full bg-transparent text-sm outline-none placeholder:text-white/60"
              />
              <Search size={16} className="text-[#ffbc11]" />
            </form>
          </div>
          <div className="space-y-1">
            {navLinks.map((item) => (
              <Link
                key={item.href + item.label}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="block rounded-md px-4 py-2.5 text-sm font-semibold transition hover:bg-[#002c2b] hover:text-[#ffbc11]"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </>
  );
}
