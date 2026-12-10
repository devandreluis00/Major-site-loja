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
  const [langOpen, setLangOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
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
    setLangOpen(false);
    setProfileOpen(false);
    setActivePrefList(null);
  };

  const navLinks = [
    { label: "Início", href: "/" },
    { label: "Todos os Jogos", href: "/produtos" },
    { label: "Moedas de Jogos", href: "/moedas" },
    { label: "Carrinho", href: "/carrinho" },
    { label: "Carteira / Adicionar Saldo", href: "/carteira" },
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
      <header className="sticky top-0 z-40 h-16 w-full overflow-x-clip bg-[#0a837f] shadow-lg sm:h-20">
        <div className="mx-auto flex h-full w-full max-w-[1920px] items-center justify-between gap-1 px-2 sm:gap-3 sm:px-4 xl:px-10">
          <div className="flex min-w-0 items-center gap-1 sm:gap-2">
            <div
              className="relative"
              onMouseEnter={() => {
                setLangOpen(false);
                setProfileOpen(false);
                setMenuOpen(true);
              }}
            >
              <button
                type="button"
                onClick={() => {
                  setLangOpen(false);
                  setProfileOpen(false);
                  setMenuOpen((open) => !open);
                }}
                className="grid size-8 shrink-0 place-items-center rounded-md transition hover:bg-black/15 sm:size-11"
                aria-label="Abrir menu"
              >
                {menuOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>

            <Link href="/" className="flex shrink-0 items-center gap-1 sm:gap-1.5">
              <img
                src="/fortnite/f91ff.png"
                alt="Logo Mejor"
                className="size-7 object-contain sm:size-11"
              />
              <span className="text-lg font-extrabold tracking-wider text-[#ffbc11] sm:text-3xl">
                MEJOR
              </span>
            </Link>
          </div>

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

          <div className="relative flex shrink-0 items-center gap-0.5 sm:gap-2.5">
            {/* Language / Region / Currency Selector */}
            <div
              className="relative"
              onMouseEnter={() => {
                setProfileOpen(false);
                setMenuOpen(false);
                setLangOpen(true);
              }}
              onMouseLeave={() => {
                setLangOpen(false);
                setActivePrefList(null);
              }}
            >
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  setProfileOpen(false);
                  setLangOpen((open) => !open);
                  setActivePrefList(null);
                }}
                title={`${preferences.region} • ${preferences.language} • ${preferences.currency}`}
                className="flex items-center gap-0.5 rounded-md p-1.5 text-black/85 transition hover:bg-black/15 sm:gap-1 sm:px-2 sm:py-2"
                aria-label="Selecionar idioma, região e moeda"
              >
                <Globe2 size={20} className="sm:size-6" />
                <ChevronDown size={13} className="hidden sm:block" />
              </button>

              {langOpen && (
                <div className="fixed right-3 top-[64px] z-50 pt-2 sm:absolute sm:right-0 sm:top-full">
                  <div className="w-[calc(100vw-1.5rem)] max-w-72 rounded-xl border border-[#ffbc11]/60 bg-[#055a56] p-4 text-white shadow-2xl sm:w-72">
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
                </div>
              )}
            </div>

            {/* Cart icon with notification dot (bolinha) */}
            <Link
              href="/carrinho"
              aria-label="Carrinho"
              className="relative grid size-8 place-items-center rounded-md transition hover:bg-black/15 sm:size-11"
            >
              <ShoppingCart size={19} className="text-black/85 sm:size-6" />
              {cartCount > 0 && (
                <span
                  title={`${cartCount} ${cartCount === 1 ? "item" : "itens"} no carrinho`}
                  className="absolute right-0.5 top-0.5 flex size-2.5 items-center justify-center rounded-full bg-[#ffbc11] ring-2 ring-[#0a837f] sm:right-1.5 sm:top-1.5 sm:size-3.5"
                />
              )}
            </Link>

            {/* Profile & Wallet icon with unified mini preview */}
            <div
              className="relative"
              onMouseEnter={() => {
                setLangOpen(false);
                setMenuOpen(false);
                setProfileOpen(true);
              }}
              onMouseLeave={() => setProfileOpen(false)}
            >
              <Link
                href={user.loggedIn ? "/perfil" : "/login"}
                onClick={() => setProfileOpen(false)}
                title={user.loggedIn ? user.displayName : "Entrar"}
                className="grid size-8 place-items-center rounded-full border border-white/40 bg-[#002c2b]/40 transition hover:border-[#ffbc11] hover:text-[#ffbc11] sm:size-10"
              >
                <User size={16} className="sm:size-5" />
              </Link>

              {profileOpen && (
                <div className="fixed right-3 top-[64px] z-50 pt-2 sm:absolute sm:right-0 sm:top-full">
                  <div className="w-[calc(100vw-1.5rem)] max-w-72 overflow-hidden rounded-2xl border border-white/25 bg-[#055a56] text-white shadow-2xl sm:w-72">
                    <div className="flex items-center gap-3 border-b border-white/15 p-4">
                      <div className="grid size-11 shrink-0 place-items-center rounded-full bg-[#002c2b] text-base font-extrabold text-[#ffbc11]">
                        {user.displayName.charAt(0).toUpperCase()}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-extrabold text-white">
                          Olá, {user.displayName}
                        </p>
                        <p className="truncate text-xs text-white/75">
                          {user.loggedIn
                            ? user.email
                            : "Entre para salvar pedidos"}
                        </p>
                      </div>
                    </div>

                    {/* Carteira integrada */}
                    <div className="border-b border-white/15 bg-[#002c2b]/45 px-4 py-3">
                      <div className="flex items-center justify-between">
                        <span className="flex items-center gap-1.5 text-xs font-bold text-white/80">
                          <DollarSign size={14} className="text-[#ffbc11]" />
                          Carteira
                        </span>
                        <span className="text-sm font-extrabold text-[#ffbc11]">
                          {formatPrice(user.balance)}
                        </span>
                      </div>
                      <Link
                        href="/carteira"
                        onClick={() => setProfileOpen(false)}
                        className="mt-2 block w-full rounded-md bg-[#076461] py-1.5 text-center text-xs font-bold text-[#ffbc11] transition hover:bg-[#ffbc11] hover:text-[#002c2b]"
                      >
                        + Adicionar Saldo
                      </Link>
                    </div>

                    <div className="divide-y divide-white/10 text-xs font-semibold">
                      {user.loggedIn ? (
                        <>
                          <Link
                            href="/perfil"
                            onClick={() => setProfileOpen(false)}
                            className="block px-4 py-2.5 transition hover:bg-[#076461] hover:text-[#ffbc11]"
                          >
                            Ver detalhes da conta
                          </Link>
                          <Link
                            href="/pedidos"
                            onClick={() => setProfileOpen(false)}
                            className="block px-4 py-2.5 transition hover:bg-[#076461] hover:text-[#ffbc11]"
                          >
                            Meus Pedidos
                          </Link>
                          {user.isAdmin && (
                            <Link
                              href="/admin"
                              onClick={() => setProfileOpen(false)}
                              className="block px-4 py-2.5 text-[#ffbc11] transition hover:bg-[#076461]"
                            >
                              Painel Administrativo
                            </Link>
                          )}
                          <button
                            type="button"
                            onClick={() => {
                              logout();
                              setProfileOpen(false);
                              router.push("/login");
                            }}
                            className="block w-full px-4 py-2.5 text-left text-red-300 transition hover:bg-[#076461]"
                          >
                            Sair da conta
                          </button>
                        </>
                      ) : (
                        <>
                          <Link
                            href="/login"
                            onClick={() => setProfileOpen(false)}
                            className="block px-4 py-2.5 text-[#ffbc11] transition hover:bg-[#076461]"
                          >
                            Entrar na conta
                          </Link>
                          <Link
                            href="/registrar"
                            onClick={() => setProfileOpen(false)}
                            className="block px-4 py-2.5 transition hover:bg-[#076461]"
                          >
                            Criar nova conta
                          </Link>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {(menuOpen || langOpen || profileOpen) && (
        <div
          className="fixed inset-0 z-30 bg-black/30"
          onClick={closeAllPopovers}
        />
      )}

      {menuOpen && (
        <nav
          onMouseLeave={() => setMenuOpen(false)}
          className="fixed left-4 top-20 z-50 w-72 rounded-lg border border-white/15 bg-[#076461] p-3 shadow-2xl"
        >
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
