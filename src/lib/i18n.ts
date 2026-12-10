export const REGIONS = [
  "Brasil",
  "Estados Unidos",
  "Europa",
  "Latam",
  "Ásia",
  "Global",
] as const;

export const LANGUAGES = [
  "Português (BR)",
  "English",
  "Español",
  "Italiano",
  "Français",
  "Deutsch",
  "日本語",
] as const;

export interface CurrencyOption {
  label: string;
  code: string;
  locale: string;
  rateFromBRL: number;
}

export const CURRENCY_OPTIONS: CurrencyOption[] = [
  { label: "Real BRA (R$)", code: "BRL", locale: "pt-BR", rateFromBRL: 1 },
  { label: "Dólar Americano ($)", code: "USD", locale: "en-US", rateFromBRL: 0.18 },
  { label: "Euro (€)", code: "EUR", locale: "de-DE", rateFromBRL: 0.165 },
  { label: "Libra Esterlina (£)", code: "GBP", locale: "en-GB", rateFromBRL: 0.14 },
  { label: "Dólar Canadense (C$)", code: "CAD", locale: "en-CA", rateFromBRL: 0.25 },
  { label: "Peso Mexicano (MX$)", code: "MXN", locale: "es-MX", rateFromBRL: 3.6 },
  { label: "Peso Argentino (ARS)", code: "ARS", locale: "es-AR", rateFromBRL: 185 },
  { label: "Iene Japonês (¥)", code: "JPY", locale: "ja-JP", rateFromBRL: 27.5 },
];

export const CURRENCY_LABELS = CURRENCY_OPTIONS.map((c) => c.label);

export function formatConvertedPrice(
  brlValue: number,
  currencyLabel: string
): string {
  const opt =
    CURRENCY_OPTIONS.find((c) => c.label === currencyLabel) ??
    CURRENCY_OPTIONS[0];
  const converted = brlValue * opt.rateFromBRL;
  return converted.toLocaleString(opt.locale, {
    style: "currency",
    currency: opt.code,
    maximumFractionDigits: opt.code === "JPY" ? 0 : 2,
  });
}

export function isProductAvailableInRegion(
  productRegions: string,
  userRegion: string
): boolean {
  if (!userRegion || userRegion === "Global") return true;
  const reg = (productRegions || "Global").toLowerCase();
  if (reg.includes("global") || reg.includes("todos")) return true;

  const target = userRegion.toLowerCase();
  if (reg.includes(target)) return true;

  if (
    target === "latam" &&
    (reg.includes("américa latina") ||
      reg.includes("america latina") ||
      reg.includes("brasil") ||
      reg.includes("méxico") ||
      reg.includes("chile"))
  ) {
    return true;
  }
  if (
    target === "estados unidos" &&
    (reg.includes("eua") || reg.includes("usa") || reg.includes("américas"))
  ) {
    return true;
  }
  if (target === "europa" && reg.includes("europe")) return true;
  if (target === "ásia" && reg.includes("asia")) return true;

  return false;
}

export interface SiteTranslations {
  searchPlaceholder: string;
  allProducts: string;
  coinsAndGifts: string;
  support: string;
  home: string;
  cart: string;
  wallet: string;
  myOrders: string;
  myProfile: string;
  login: string;
  register: string;
  logout: string;
  addToCart: string;
  viewDetails: string;
  viewAll: string;
  viewOffers: string;
  exploreAll: string;
  viewCoins: string;
  backHome: string;
  settingsTitle: string;
  settingsSubtitle: string;
  regionLabel: string;
  languageLabel: string;
  currencyLabel: string;
  buyNow: string;
  availableRegions: string;
  relatedProducts: string;
  technicalDetails: string;
  systemRequirements: string;
  customerReviews: string;
  continueShopping: string;
  forYou: string;
  deals: string;
  topPicks: string;
  onlineCurrencies: string;
  startingAt: string;
  profileTitle: string;
  saveChanges: string;
  walletBalance: string;
  addBalance: string;
  checkoutContinue: string;
  subtotal: string;
  total: string;
}

const TRANSLATIONS: Record<string, SiteTranslations> = {
  "Português (BR)": {
    searchPlaceholder: "O que você está procurando hoje?",
    allProducts: "Todos os Produtos",
    coinsAndGifts: "Moedas & Gift Cards",
    support: "Suporte",
    home: "Início",
    cart: "Carrinho",
    wallet: "Carteira",
    myOrders: "Meus Pedidos",
    myProfile: "Meu Perfil",
    login: "Entrar",
    register: "Criar Conta",
    logout: "Sair da conta",
    addToCart: "Adicionar",
    viewDetails: "Ver detalhes",
    viewAll: "Ver todos",
    viewOffers: "Ver todas as ofertas",
    exploreAll: "Explorar tudo",
    viewCoins: "Ver moedas",
    backHome: "Voltar para a página inicial",
    settingsTitle: "Atualize suas configurações",
    settingsSubtitle: "Defina sua região, idioma e moeda preferidos.",
    regionLabel: "Região:",
    languageLabel: "Idioma:",
    currencyLabel: "Moeda:",
    buyNow: "Comprar Agora",
    availableRegions: "Regiões Disponíveis",
    relatedProducts: "Produtos Relacionados",
    technicalDetails: "Detalhes técnicos",
    systemRequirements: "Requisitos de Sistema",
    customerReviews: "Avaliações de clientes",
    continueShopping: "Continue comprando",
    forYou: "Escolhas para você",
    deals: "Ofertas com Desconto",
    topPicks: "Principais Escolhas da MEJOR",
    onlineCurrencies: "Moedas de jogos online",
    startingAt: "A partir de",
    profileTitle: "Olá,",
    saveChanges: "Salvar Alterações",
    walletBalance: "Saldo na carteira",
    addBalance: "Adicionar Saldo",
    checkoutContinue: "Continuar",
    subtotal: "Subtotal",
    total: "Total",
  },
  English: {
    searchPlaceholder: "What are you looking for today?",
    allProducts: "All Products",
    coinsAndGifts: "Coins & Gift Cards",
    support: "Support",
    home: "Home",
    cart: "Cart",
    wallet: "Wallet",
    myOrders: "My Orders",
    myProfile: "My Profile",
    login: "Sign In",
    register: "Create Account",
    logout: "Sign Out",
    addToCart: "Add",
    viewDetails: "View details",
    viewAll: "View all",
    viewOffers: "View all deals",
    exploreAll: "Explore all",
    viewCoins: "View coins",
    backHome: "Back to home",
    settingsTitle: "Update your settings",
    settingsSubtitle: "Choose your preferred region, language, and currency.",
    regionLabel: "Region:",
    languageLabel: "Language:",
    currencyLabel: "Currency:",
    buyNow: "Buy Now",
    availableRegions: "Available Regions",
    relatedProducts: "Related Products",
    technicalDetails: "Technical Details",
    systemRequirements: "System Requirements",
    customerReviews: "Customer Reviews",
    continueShopping: "Continue Shopping",
    forYou: "Picks for You",
    deals: "Discount Deals",
    topPicks: "MEJOR Top Picks",
    onlineCurrencies: "Online Game Currencies",
    startingAt: "Starting at",
    profileTitle: "Hello,",
    saveChanges: "Save Changes",
    walletBalance: "Wallet Balance",
    addBalance: "Add Balance",
    checkoutContinue: "Continue",
    subtotal: "Subtotal",
    total: "Total",
  },
  Español: {
    searchPlaceholder: "¿Qué estás buscando hoy?",
    allProducts: "Todos los Productos",
    coinsAndGifts: "Monedas y Tarjetas",
    support: "Soporte",
    home: "Inicio",
    cart: "Carrito",
    wallet: "Billetera",
    myOrders: "Mis Pedidos",
    myProfile: "Mi Perfil",
    login: "Iniciar sesión",
    register: "Crear cuenta",
    logout: "Cerrar sesión",
    addToCart: "Añadir",
    viewDetails: "Ver detalles",
    viewAll: "Ver todos",
    viewOffers: "Ver todas las ofertas",
    exploreAll: "Explorar todo",
    viewCoins: "Ver monedas",
    backHome: "Volver al inicio",
    settingsTitle: "Actualiza tu configuración",
    settingsSubtitle: "Define tu región, idioma y moneda preferidos.",
    regionLabel: "Región:",
    languageLabel: "Idioma:",
    currencyLabel: "Moneda:",
    buyNow: "Comprar Ahora",
    availableRegions: "Regiones Disponibles",
    relatedProducts: "Productos Relacionados",
    technicalDetails: "Detalles técnicos",
    systemRequirements: "Requisitos del Sistema",
    customerReviews: "Reseñas de clientes",
    continueShopping: "Seguir comprando",
    forYou: "Elegidos para ti",
    deals: "Ofertas con Descuento",
    topPicks: "Principales Elecciones",
    onlineCurrencies: "Monedas de juegos online",
    startingAt: "Desde",
    profileTitle: "Hola,",
    saveChanges: "Guardar Cambios",
    walletBalance: "Saldo en billetera",
    addBalance: "Añadir Saldo",
    checkoutContinue: "Continuar",
    subtotal: "Subtotal",
    total: "Total",
  },
  Italiano: {
    searchPlaceholder: "Cosa stai cercando oggi?",
    allProducts: "Tutti i Prodotti",
    coinsAndGifts: "Monete e Gift Card",
    support: "Supporto",
    home: "Home",
    cart: "Carrello",
    wallet: "Portafoglio",
    myOrders: "I miei Ordini",
    myProfile: "Il mio Profilo",
    login: "Accedi",
    register: "Registrati",
    logout: "Esci",
    addToCart: "Aggiungi",
    viewDetails: "Dettagli",
    viewAll: "Vedi tutti",
    viewOffers: "Vedi offerte",
    exploreAll: "Esplora tutto",
    viewCoins: "Vedi monete",
    backHome: "Torna alla home",
    settingsTitle: "Aggiorna le impostazioni",
    settingsSubtitle: "Scegli regione, lingua e valuta preferite.",
    regionLabel: "Regione:",
    languageLabel: "Lingua:",
    currencyLabel: "Valuta:",
    buyNow: "Acquista Ora",
    availableRegions: "Regioni Disponibili",
    relatedProducts: "Prodotti Correlati",
    technicalDetails: "Dettagli tecnici",
    systemRequirements: "Requisiti di Sistema",
    customerReviews: "Recensioni clienti",
    continueShopping: "Continua gli acquisti",
    forYou: "Scelti per te",
    deals: "Offerte Scontate",
    topPicks: "Migliori Scelte",
    onlineCurrencies: "Valute di giochi online",
    startingAt: "A partire da",
    profileTitle: "Ciao,",
    saveChanges: "Salva Modifiche",
    walletBalance: "Saldo portafoglio",
    addBalance: "Aggiungi Saldo",
    checkoutContinue: "Continua",
    subtotal: "Subtotale",
    total: "Totale",
  },
  Français: {
    searchPlaceholder: "Que recherchez-vous aujourd'hui ?",
    allProducts: "Tous les Produits",
    coinsAndGifts: "Monnaies & Cartes",
    support: "Support",
    home: "Accueil",
    cart: "Panier",
    wallet: "Portefeuille",
    myOrders: "Mes Commandes",
    myProfile: "Mon Profil",
    login: "Connexion",
    register: "Créer un compte",
    logout: "Déconnexion",
    addToCart: "Ajouter",
    viewDetails: "Voir détails",
    viewAll: "Voir tout",
    viewOffers: "Voir les offres",
    exploreAll: "Tout explorer",
    viewCoins: "Voir monnaies",
    backHome: "Retour à l'accueil",
    settingsTitle: "Mettre à jour vos paramètres",
    settingsSubtitle: "Choisissez votre région, langue et devise.",
    regionLabel: "Région :",
    languageLabel: "Langue :",
    currencyLabel: "Devise :",
    buyNow: "Acheter Maintenant",
    availableRegions: "Régions Disponibles",
    relatedProducts: "Produits Associés",
    technicalDetails: "Détails techniques",
    systemRequirements: "Configuration Requise",
    customerReviews: "Avis Clients",
    continueShopping: "Continuer vos achats",
    forYou: "Sélection pour vous",
    deals: "Offres en Promotion",
    topPicks: "Meilleurs Choix",
    onlineCurrencies: "Monnaies de jeux en ligne",
    startingAt: "À partir de",
    profileTitle: "Bonjour,",
    saveChanges: "Enregistrer",
    walletBalance: "Solde portefeuille",
    addBalance: "Ajouter du solde",
    checkoutContinue: "Continuer",
    subtotal: "Sous-total",
    total: "Total",
  },
  Deutsch: {
    searchPlaceholder: "Wonach suchst du heute?",
    allProducts: "Alle Produkte",
    coinsAndGifts: "Münzen & Geschenkkarten",
    support: "Support",
    home: "Startseite",
    cart: "Warenkorb",
    wallet: "Guthaben",
    myOrders: "Meine Bestellungen",
    myProfile: "Mein Profil",
    login: "Anmelden",
    register: "Konto erstellen",
    logout: "Abmelden",
    addToCart: "Hinzufügen",
    viewDetails: "Details",
    viewAll: "Alle ansehen",
    viewOffers: "Alle Angebote",
    exploreAll: "Alles entdecken",
    viewCoins: "Münzen ansehen",
    backHome: "Zur Startseite",
    settingsTitle: "Einstellungen aktualisieren",
    settingsSubtitle: "Wähle Region, Sprache und Währung.",
    regionLabel: "Region:",
    languageLabel: "Sprache:",
    currencyLabel: "Währung:",
    buyNow: "Jetzt Kaufen",
    availableRegions: "Verfügbare Regionen",
    relatedProducts: "Ähnliche Produkte",
    technicalDetails: "Technische Details",
    systemRequirements: "Systemanforderungen",
    customerReviews: "Kundenbewertungen",
    continueShopping: "Weiter einkaufen",
    forYou: "Für dich ausgewählt",
    deals: "Rabattangebote",
    topPicks: "Top-Auswahl",
    onlineCurrencies: "Online-Spielwährungen",
    startingAt: "Ab",
    profileTitle: "Hallo,",
    saveChanges: "Änderungen speichern",
    walletBalance: "Guthaben",
    addBalance: "Guthaben aufladen",
    checkoutContinue: "Weiter",
    subtotal: "Zwischensumme",
    total: "Gesamt",
  },
  日本語: {
    searchPlaceholder: "今日は何をお探しですか？",
    allProducts: "すべての商品",
    coinsAndGifts: "ゲーム通貨・ギフトカード",
    support: "サポート",
    home: "ホーム",
    cart: "カート",
    wallet: "ウォレット",
    myOrders: "注文履歴",
    myProfile: "プロフィール",
    login: "ログイン",
    register: "新規登録",
    logout: "ログアウト",
    addToCart: "カートに追加",
    viewDetails: "詳細を見る",
    viewAll: "すべて見る",
    viewOffers: "セールを見る",
    exploreAll: "すべて探索",
    viewCoins: "通貨を見る",
    backHome: "ホームに戻る",
    settingsTitle: "設定を更新",
    settingsSubtitle: "地域・言語・通貨を選択してください。",
    regionLabel: "地域:",
    languageLabel: "言語:",
    currencyLabel: "通貨:",
    buyNow: "今すぐ購入",
    availableRegions: "利用可能な地域",
    relatedProducts: "関連商品",
    technicalDetails: "技術詳細",
    systemRequirements: "システム要件",
    customerReviews: "カスタマーレビュー",
    continueShopping: "買い物を続ける",
    forYou: "あなたへのおすすめ",
    deals: "割引セール",
    topPicks: "おすすめ人気作",
    onlineCurrencies: "ゲーム内通貨",
    startingAt: "最低価格",
    profileTitle: "こんにちは、",
    saveChanges: "変更を保存",
    walletBalance: "ウォレット残高",
    addBalance: "残高を追加",
    checkoutContinue: "次へ進む",
    subtotal: "小計",
    total: "合計",
  },
};

export function getTranslations(language: string): SiteTranslations {
  return TRANSLATIONS[language] ?? TRANSLATIONS["Português (BR)"];
}
