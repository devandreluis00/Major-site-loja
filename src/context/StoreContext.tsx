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

export interface UserPreferences {
  region: string;
  language: string;
  currency: string;
}

interface StoreContextType {
  products: Product[];
  categories: string[];
  gameCurrencies: GameCurrency[];
  cart: CartItem[];
  cartCount: number;
  cartTotal: number;
  user: UserProfile;
  orders: OrderRecord[];
  preferences: UserPreferences;
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  checkout: () => boolean;
  login: (email: string, name?: string) => void;
  register: (data: Partial<UserProfile>) => void;
  logout: () => void;
  updateProfile: (data: Partial<UserProfile>) => void;
  addBalance: (amount: number) => void;
  updatePreferences: (prefs: Partial<UserPreferences>) => void;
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

const DEFAULT_USER: UserProfile = {
  displayName: "André",
  fullName: "André Silva",
  email: "user.ucb@email.com",
  phone: "(61) 99999-0000",
  birthDate: "2002-05-15",
  cpf: "000.000.000-00",
  balance: 250.0,
  loggedIn: false,
  isAdmin: false,
};

const DEFAULT_PREFERENCES: UserPreferences = {
  region: "Brasil",
  language: "Português BRA",
  currency: "Real BRA (R$)",
};

const StoreContext = createContext<StoreContextType | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [categories, setCategories] = useState<string[]>(INITIAL_CATEGORIES);
  const [gameCurrencies, setGameCurrencies] =
    useState<GameCurrency[]>(GAME_CURRENCIES);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [user, setUser] = useState<UserProfile>(DEFAULT_USER);
  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [preferences, setPreferences] =
    useState<UserPreferences>(DEFAULT_PREFERENCES);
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

      if (savedProducts) setProducts(JSON.parse(savedProducts));
      if (savedCategories) setCategories(JSON.parse(savedCategories));
      if (savedCurrencies) setGameCurrencies(JSON.parse(savedCurrencies));
      if (savedCart) setCart(JSON.parse(savedCart));
      if (savedUser) setUser(JSON.parse(savedUser));
      if (savedOrders) setOrders(JSON.parse(savedOrders));
      if (savedPrefs) setPreferences(JSON.parse(savedPrefs));
    } catch {
      // Ignore storage errors
    }
    setHydrated(true);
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

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const cartTotal = cart.reduce(
    (acc, item) => acc + item.product.price * item.quantity,
    0
  );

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

  const checkout = () => {
    if (cart.length === 0) {
      toast.error("Seu carrinho está vazio.");
      return false;
    }
    const newOrder: OrderRecord = {
      id: `MJ-${Math.floor(100000 + Math.random() * 900000)}`,
      date: new Date().toLocaleDateString("pt-BR"),
      total: cartTotal,
      customerName: user.fullName || user.displayName,
      customerEmail: user.email,
      items: cart.map((item) => ({
        name: item.product.name,
        quantity: item.quantity,
        price: item.product.price,
      })),
    };
    setOrders((prev) => [newOrder, ...prev]);
    setCart([]);
    toast.success(`Compra finalizada! Pedido ${newOrder.id} confirmado.`);
    return true;
  };

  const login = (email: string, name?: string) => {
    setUser((prev) => ({
      ...prev,
      email,
      displayName: name || email.split("@")[0] || prev.displayName,
      loggedIn: true,
    }));
    toast.success("Login realizado com sucesso!");
  };

  const register = (data: Partial<UserProfile>) => {
    setUser((prev) => ({
      ...prev,
      ...data,
      displayName: data.fullName?.split(" ")[0] || prev.displayName,
      loggedIn: true,
    }));
    toast.success("Conta criada com sucesso!");
  };

  const logout = () => {
    setUser((prev) => ({ ...prev, loggedIn: false }));
    toast("Você saiu da sua conta.");
  };

  const updateProfile = (data: Partial<UserProfile>) => {
    setUser((prev) => ({ ...prev, ...data }));
    toast.success("Perfil atualizado com sucesso!");
  };

  const addBalance = (amount: number) => {
    setUser((prev) => ({ ...prev, balance: prev.balance + amount }));
    toast.success(`R$ ${amount.toFixed(2).replace(".", ",")} adicionados à carteira!`);
  };

  const updatePreferences = (prefs: Partial<UserPreferences>) => {
    setPreferences((prev) => ({ ...prev, ...prefs }));
    toast.success("Configurações atualizadas!");
  };

  const addProduct = (product: Product) => {
    setProducts((prev) => [product, ...prev]);
    toast.success(`Produto "${product.name}" criado!`);
  };

  const updateProduct = (product: Product) => {
    setProducts((prev) =>
      prev.map((item) => (item.id === product.id ? product : item))
    );
    toast.success(`Produto "${product.name}" atualizado!`);
  };

  const deleteProduct = (productId: string) => {
    setProducts((prev) => prev.filter((item) => item.id !== productId));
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
    toast.success(`Categoria "${clean}" criada!`);
  };

  const deleteCategory = (name: string) => {
    setCategories((prev) => prev.filter((c) => c !== name));
    toast(`Categoria "${name}" removida.`, { icon: "🗑️" });
  };

  const addGameCurrency = (currency: GameCurrency) => {
    setGameCurrencies((prev) => [...prev, currency]);
    toast.success(`Moeda de "${currency.gameName}" adicionada!`);
  };

  const addCurrencyPack = (gameSlug: string, pack: Product) => {
    setGameCurrencies((prev) =>
      prev.map((gc) =>
        gc.slug === gameSlug ? { ...gc, packs: [...gc.packs, pack] } : gc
      )
    );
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
    toast("Pacote removido.", { icon: "🗑️" });
  };

  return (
    <StoreContext.Provider
      value={{
        products,
        categories,
        gameCurrencies,
        cart,
        cartCount,
        cartTotal,
        user,
        orders,
        preferences,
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
