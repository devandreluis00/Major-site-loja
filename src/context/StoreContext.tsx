"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import toast from "react-hot-toast";
import {
  GAME_CURRENCIES,
  GameCurrency,
  INITIAL_CATEGORIES,
  INITIAL_PRODUCTS,
  Product,
} from "@/lib/catalog";
import {
  formatConvertedPrice,
  getTranslations,
  isProductAvailableInRegion,
  SiteTranslations,
} from "@/lib/i18n";

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface UserProfile {
  displayName: string;
  fullName: string;
  email: string;
  phone: string;
  birthDate: string;
  cpf: string;
  balance: number;
  loggedIn: boolean;
  isAdmin: boolean;
}

export interface OrderRecord {
  id: string;
  date: string;
  total: number;
  customerName?: string;
  customerEmail?: string;
  items: { name: string; quantity: number; price: number }[];
}

export interface HomeConfig {
  recentTitle: string;
  forYouTitle: string;
  dealsTitle: string;
  topPicksTitle: string;
  currenciesTitle: string;
}

export interface UserPreferences {
  region: string;
  language: string;
  currency: string;
}

export interface BillingInfo {
  fullName: string;
  cpf: string;
  cep: string;
  street: string;
  number: string;
  complement?: string;
  neighborhood: string;
  city: string;
  state: string;
}

interface StoreContextType {
  products: Product[];
  visibleProducts: Product[];
  categories: string[];
  gameCurrencies: GameCurrency[];
  cart: CartItem[];
  cartCount: number;
  cartTotal: number;
  user: UserProfile;
  orders: OrderRecord[];
  preferences: UserPreferences;
  homeConfig: HomeConfig;
  t: SiteTranslations;
  formatStorePrice: (brlValue: number) => string;
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  checkout: (options?: {
    paymentMethod?: "pix" | "stripe" | "boleto" | "wallet";
    discountPercent?: number;
    billing?: BillingInfo;
  }) => Promise<boolean>;
  login: (email: string, password?: string, name?: string) => Promise<boolean>;
  register: (data: Partial<UserProfile> & { password?: string }) => Promise<boolean>;
  logout: () => Promise<void>;
  updateProfile: (data: Partial<UserProfile>) => Promise<void>;
  addBalance: (amount: number) => Promise<void>;
  updatePreferences: (prefs: Partial<UserPreferences>) => void;
  updateHomeConfig: (config: Partial<HomeConfig>) => void;
  addProduct: (product: Product) => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (productId: string) => void;
  addCategory: (name: string) => void;
  deleteCategory: (name: string) => void;
  addGameCurrency: (currency: GameCurrency) => void;
  addCurrencyPack: (gameSlug: string, pack: Product) => void;
  updateCurrencyPack: (gameSlug: string, pack: Product) => void;
  deleteCurrencyPack: (gameSlug: string, packId: string) => void;
}

const GUEST_USER: UserProfile = {
  displayName: "Visitante",
  fullName: "",
  email: "",
  phone: "",
  birthDate: "",
  cpf: "",
  balance: 0,
  loggedIn: false,
  isAdmin: false,
};

const DEFAULT_PREFERENCES: UserPreferences = {
  region: "Brasil",
  language: "Português (BR)",
  currency: "Real BRA (R$)",
};

const DEFAULT_HOME_CONFIG: HomeConfig = {
  recentTitle: "Continue comprando",
  forYouTitle: "Escolhas para você",
  dealsTitle: "Ofertas com Desconto",
  topPicksTitle: "Principais Escolhas da MEJOR",
  currenciesTitle: "Moedas de jogos online",
};

const StoreContext = createContext<StoreContextType | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [categories, setCategories] = useState<string[]>(INITIAL_CATEGORIES);
  const [gameCurrencies, setGameCurrencies] =
    useState<GameCurrency[]>(GAME_CURRENCIES);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [user, setUser] = useState<UserProfile>(GUEST_USER);
  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [preferences, setPreferences] =
    useState<UserPreferences>(DEFAULT_PREFERENCES);
  const [homeConfig, setHomeConfig] = useState<HomeConfig>(DEFAULT_HOME_CONFIG);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const savedProducts = localStorage.getItem("mejor_products");
      const savedCategories = localStorage.getItem("mejor_categories");
      const savedCurrencies = localStorage.getItem("mejor_currencies");
      const savedCart = localStorage.getItem("mejor_cart");
      const savedUser = localStorage.getItem("mejor_user");
      const savedOrders = localStorage.getItem("mejor_orders");
      const savedPrefs = localStorage.getItem("mejor_preferences");
      const savedHomeConfig = localStorage.getItem("mejor_home_config");

      if (savedProducts) setProducts(JSON.parse(savedProducts));
      if (savedCategories) setCategories(JSON.parse(savedCategories));
      if (savedCurrencies) setGameCurrencies(JSON.parse(savedCurrencies));
      if (savedCart) setCart(JSON.parse(savedCart));
      if (savedUser) setUser(JSON.parse(savedUser));
      if (savedOrders) setOrders(JSON.parse(savedOrders));
      if (savedPrefs) setPreferences(JSON.parse(savedPrefs));
      if (savedHomeConfig)
        setHomeConfig({ ...DEFAULT_HOME_CONFIG, ...JSON.parse(savedHomeConfig) });
    } catch {
      // Ignore storage errors
    }
    setHydrated(true);

    fetch("/api/catalog")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.products) setProducts(data.products);
        if (data?.categories) setCategories(data.categories);
        if (data?.gameCurrencies) setGameCurrencies(data.gameCurrencies);
      })
      .catch(() => {
        // Fallback to local catalog
      });

    fetch("/api/profile")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.user) {
          setUser(data.user);
          if (data.preferences) setPreferences(data.preferences);
          if (Array.isArray(data.orders)) setOrders(data.orders);
        }
      })
      .catch(() => {
        // Offline or DB not configured yet
      });
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem("mejor_products", JSON.stringify(products));
  }, [products, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem("mejor_categories", JSON.stringify(categories));
  }, [categories, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem("mejor_currencies", JSON.stringify(gameCurrencies));
  }, [gameCurrencies, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem("mejor_cart", JSON.stringify(cart));
  }, [cart, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem("mejor_user", JSON.stringify(user));
  }, [user, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem("mejor_orders", JSON.stringify(orders));
  }, [orders, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem("mejor_preferences", JSON.stringify(preferences));
  }, [preferences, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem("mejor_home_config", JSON.stringify(homeConfig));
  }, [homeConfig, hydrated]);

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const cartTotal = cart.reduce(
    (acc, item) => acc + item.product.price * item.quantity,
    0
  );

  const visibleProducts = products.filter((p) =>
    isProductAvailableInRegion(p.regions, preferences.region)
  );
  const t = getTranslations(preferences.language);
  const formatStorePrice = (brlValue: number) =>
    formatConvertedPrice(brlValue, preferences.currency);

  const addToCart = (product: Product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    toast.success(`${product.name} adicionado ao carrinho!`);
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
    toast("Item removido do carrinho", { icon: "🗑️" });
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => setCart([]);

  const checkout = async (options?: {
    paymentMethod?: "pix" | "stripe" | "boleto" | "wallet";
    discountPercent?: number;
    billing?: BillingInfo;
  }): Promise<boolean> => {
    if (cart.length === 0) {
      toast.error("Seu carrinho está vazio.");
      return false;
    }

    const paymentMethod = options?.paymentMethod ?? "pix";
    const discountPercent = options?.discountPercent ?? 0;
    const billing = options?.billing;
    const finalTotal = Math.max(
      0,
      Number((cartTotal * (1 - discountPercent / 100)).toFixed(2))
    );

    if (paymentMethod === "wallet" && user.balance < finalTotal) {
      toast.error("Saldo insuficiente na carteira MEJOR.");
      return false;
    }

    const orderItems = cart.map((item) => ({
      name: item.product.name,
      quantity: item.quantity,
      price: item.product.price,
    }));

    if (user.loggedIn) {
      try {
        const res = await fetch("/api/orders", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            items: orderItems,
            paymentMethod,
            discountPercent,
            billing,
          }),
        });
        const data = await res.json();
        if (res.ok && data.order) {
          setOrders((prev) => [data.order, ...prev]);
          if (paymentMethod === "wallet") {
            setUser((prev) => ({
              ...prev,
              balance: Math.max(0, Number((prev.balance - finalTotal).toFixed(2))),
            }));
          }
          setCart([]);
          toast.success(`Compra finalizada! Pedido ${data.order.id} confirmado.`);
          return true;
        }
        if (res.status === 400) {
          toast.error(data.error || "Não foi possível finalizar o pedido.");
          return false;
        }
      } catch {
        // Fallback to local order if DB is not connected yet
      }
    }

    const newOrder: OrderRecord = {
      id: `MJ-${Math.floor(100000 + Math.random() * 900000)}`,
      date: new Date().toLocaleDateString("pt-BR"),
      total: finalTotal,
      customerName: user.fullName || user.displayName,
      customerEmail: user.email,
      items: orderItems,
    };
    if (paymentMethod === "wallet") {
      setUser((prev) => ({
        ...prev,
        balance: Math.max(0, Number((prev.balance - finalTotal).toFixed(2))),
      }));
    }
    setOrders((prev) => [newOrder, ...prev]);
    setCart([]);
    toast.success(`Compra finalizada! Pedido ${newOrder.id} confirmado.`);
    return true;
  };

  const login = async (
    email: string,
    password?: string,
    name?: string
  ): Promise<boolean> => {
    if (password) {
      try {
        const res = await fetch("/api/auth/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password }),
        });
        const data = await res.json();
        if (res.ok && data.user) {
          setUser(data.user);
          toast.success("Login realizado com sucesso!");
          return true;
        }
        if (res.status === 401 || res.status === 400) {
          toast.error(data.error || "E-mail ou senha incorretos.");
          return false;
        }
      } catch {
        // Fallback if DB is not configured yet
      }
    }

    setUser({
      ...GUEST_USER,
      email,
      displayName: name || email.split("@")[0] || "Usuário",
      fullName: name || email.split("@")[0] || "Usuário",
      loggedIn: true,
    });
    toast.success("Login realizado com sucesso!");
    return true;
  };

  const register = async (
    data: Partial<UserProfile> & { password?: string }
  ): Promise<boolean> => {
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (res.ok && json.user) {
        setUser(json.user);
        setOrders([]);
        toast.success("Conta criada e salva no banco de dados!");
        return true;
      }
      if (res.status === 400 || res.status === 409) {
        toast.error(json.error || "Não foi possível criar a conta.");
        return false;
      }
    } catch {
      // Fallback if DB is not configured yet
    }

    setUser({
      ...GUEST_USER,
      ...data,
      displayName: data.fullName?.split(" ")[0] || "Usuário",
      loggedIn: true,
    });
    setOrders([]);
    toast.success("Conta criada com sucesso!");
    return true;
  };

  const logout = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
    } catch {
      // Ignore network errors
    }
    setUser(GUEST_USER);
    setOrders([]);
    localStorage.removeItem("mejor_user");
    toast("Você saiu da sua conta.");
  };

  const updateProfile = async (data: Partial<UserProfile>) => {
    if (user.loggedIn) {
      try {
        const res = await fetch("/api/profile", {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        });
        if (res.ok) {
          const json = await res.json();
          if (json.user) setUser(json.user);
          toast.success("Perfil atualizado no banco de dados!");
          return;
        }
      } catch {
        // Fallback to local state
      }
    }
    setUser((prev) => ({ ...prev, ...data }));
    toast.success("Perfil atualizado com sucesso!");
  };

  const addBalance = async (amount: number) => {
    if (user.loggedIn) {
      try {
        const res = await fetch("/api/wallet/deposit", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ amount }),
        });
        const json = await res.json();
        if (res.ok && typeof json.balance === "number") {
          setUser((prev) => ({ ...prev, balance: json.balance }));
          toast.success(
            `R$ ${amount.toFixed(2).replace(".", ",")} adicionados à carteira!`
          );
          return;
        }
        if (res.status === 400 || res.status === 401) {
          toast.error(json.error || "Não foi possível adicionar saldo.");
          return;
        }
      } catch {
        // Fallback
      }
    }
    setUser((prev) => ({ ...prev, balance: prev.balance + amount }));
    toast.success(`R$ ${amount.toFixed(2).replace(".", ",")} adicionados à carteira!`);
  };

  const updatePreferences = (prefs: Partial<UserPreferences>) => {
    setPreferences((prev) => ({ ...prev, ...prefs }));
    toast.success("Configurações atualizadas!");
  };

  const updateHomeConfig = (config: Partial<HomeConfig>) => {
    setHomeConfig((prev) => ({ ...prev, ...config }));
    toast.success("Layout da página inicial atualizado!");
  };

  const addProduct = (product: Product) => {
    setProducts((prev) => [product, ...prev]);
    fetch("/api/admin/products", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(product),
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.product) {
          setProducts((prev) =>
            prev.map((p) => (p.id === product.id ? data.product : p))
          );
        }
      })
      .catch(() => {});
    toast.success(`Produto "${product.name}" criado!`);
  };

  const updateProduct = (product: Product) => {
    setProducts((prev) =>
      prev.map((item) => (item.id === product.id ? product : item))
    );
    fetch(`/api/admin/products/${product.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(product),
    }).catch(() => {});
    toast.success(`Produto "${product.name}" atualizado!`);
  };

  const deleteProduct = (productId: string) => {
    setProducts((prev) => prev.filter((item) => item.id !== productId));
    fetch(`/api/admin/products/${productId}`, { method: "DELETE" }).catch(
      () => {}
    );
    toast("Produto removido do catálogo.", { icon: "🗑️" });
  };

  const addCategory = (name: string) => {
    const clean = name.trim();
    if (!clean) return;
    if (categories.some((c) => c.toLowerCase() === clean.toLowerCase())) {
      toast.error("Essa categoria já existe.");
      return;
    }
    setCategories((prev) => [...prev, clean]);
    fetch("/api/admin/categories", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: clean }),
    }).catch(() => {});
    toast.success(`Categoria "${clean}" criada!`);
  };

  const deleteCategory = (name: string) => {
    setCategories((prev) => prev.filter((c) => c !== name));
    fetch("/api/admin/categories", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name }),
    }).catch(() => {});
    toast(`Categoria "${name}" removida.`, { icon: "🗑️" });
  };

  const addGameCurrency = (currency: GameCurrency) => {
    setGameCurrencies((prev) => [...prev, currency]);
    fetch("/api/admin/currencies", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(currency),
    }).catch(() => {});
    toast.success(`Moeda de "${currency.gameName}" adicionada!`);
  };

  const addCurrencyPack = (gameSlug: string, pack: Product) => {
    setGameCurrencies((prev) =>
      prev.map((gc) =>
        gc.slug === gameSlug ? { ...gc, packs: [...gc.packs, pack] } : gc
      )
    );
    fetch(`/api/admin/currencies/${gameSlug}/packs`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(pack),
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.pack?.id) {
          setGameCurrencies((prev) =>
            prev.map((gc) =>
              gc.slug === gameSlug
                ? {
                    ...gc,
                    packs: gc.packs.map((p) =>
                      p.id === pack.id ? { ...p, id: data.pack.id } : p
                    ),
                  }
                : gc
            )
          );
        }
      })
      .catch(() => {});
    toast.success(`Pacote "${pack.name}" adicionado!`);
  };

  const updateCurrencyPack = (gameSlug: string, pack: Product) => {
    setGameCurrencies((prev) =>
      prev.map((gc) =>
        gc.slug === gameSlug
          ? {
              ...gc,
              packs: gc.packs.map((p) => (p.id === pack.id ? pack : p)),
            }
          : gc
      )
    );
    fetch(`/api/admin/currencies/${gameSlug}/packs`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(pack),
    }).catch(() => {});
    toast.success(`Pacote "${pack.name}" atualizado!`);
  };

  const deleteCurrencyPack = (gameSlug: string, packId: string) => {
    setGameCurrencies((prev) =>
      prev.map((gc) =>
        gc.slug === gameSlug
          ? { ...gc, packs: gc.packs.filter((p) => p.id !== packId) }
          : gc
      )
    );
    fetch(`/api/admin/currencies/${gameSlug}/packs`, {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: packId }),
    }).catch(() => {});
    toast("Pacote removido.", { icon: "🗑️" });
  };

  return (
    <StoreContext.Provider
      value={{
        products,
        visibleProducts,
        categories,
        gameCurrencies,
        cart,
        cartCount,
        cartTotal,
        user,
        orders,
        preferences,
        homeConfig,
        t,
        formatStorePrice,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        checkout,
        login,
        register,
        logout,
        updateProfile,
        addBalance,
        updatePreferences,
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
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error("useStore must be used inside StoreProvider");
  }
  return ctx;
}
