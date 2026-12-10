export interface ProductReview {
  id: string;
  author: string;
  rating: number;
  date: string;
  comment: string;
}

export const INITIAL_CATEGORIES: string[] = ["Jogos", "Ação", "Terror", "RPGS"];

export interface Product {
  id: string;
  slug: string;
  name: string;
  productType?: "jogo" | "servico";
  deliveryType?: "DIGITAL" | "PHYSICAL";
  category: string;
  price: number;
  originalPrice?: number;
  image: string;
  gallery?: string[];
  description: string;
  platform: string;
  ageRating: {
    label: string;
    age: string;
    color: string;
    description: string;
  };
  regions: string;
  rating: number;
  featured?: boolean;
  relatedIds?: string[];
  technicalDetails: {
    developer: string;
    publisher: string;
    releaseDate: string;
    genre: string;
    languages: string;
  };
  systemRequirements: {
    minimum: string[];
    recommended: string[];
  };
  reviews: ProductReview[];
}

export const INITIAL_PRODUCTS: Product[] = [
  {
    id: "hollow-knight",
    slug: "hollow-knight",
    name: "Hollow Knight",
    category: "Jogos",
    price: 47.99,
    originalPrice: 89.0,
    image: "/fortnite/02016.png",
    gallery: ["/fortnite/02016.png"],
    description:
      "Forje seu caminho em Hollow Knight! Uma aventura de ação épica em um vasto reino arruinado de insetos e heróis.",
    platform: "Steam Windows",
    ageRating: {
      label: "Classificação Indicativa: 10 ANOS",
      age: "10",
      color: "#0ea5e9",
      description: "Violência fantasiosa",
    },
    regions: "Brasil, Chile, Colômbia, México e Peru.",
    rating: 5,
    featured: true,
    technicalDetails: {
      developer: "Team Cherry",
      publisher: "Team Cherry",
      releaseDate: "24/02/2017",
      genre: "Metroidvania, Ação, Aventura",
      languages: "Português (BR), Inglês, Espanhol",
    },
    systemRequirements: {
      minimum: [
        "SO: Windows 7 (64-bit)",
        "Processador: Intel Core 2 Duo E5200",
        "Memória: 4 GB de RAM",
        "Placa de vídeo: GeForce 9800GTX+ (1GB)",
        "Armazenamento: 9 GB de espaço disponível",
      ],
      recommended: [
        "SO: Windows 10 (64-bit)",
        "Processador: Intel Core i5",
        "Memória: 8 GB de RAM",
        "Placa de vídeo: GeForce GTX 560",
        "Armazenamento: 9 GB de espaço disponível",
      ],
    },
    reviews: [
      {
        id: "r1",
        author: "Lucas M.",
        rating: 5,
        date: "12/11/2026",
        comment: "Obra-prima absoluta! Entrega da chave na hora e preço excelente.",
      },
      {
        id: "r2",
        author: "Mariana S.",
        rating: 5,
        date: "03/11/2026",
        comment: "Trilha sonora incrível e combate super responsivo.",
      },
    ],
  },
  {
    id: "silent-hill-2",
    slug: "silent-hill-2",
    name: "Silent Hill 2",
    category: "Jogos",
    price: 250.0,
    originalPrice: 349.9,
    image: "/fortnite/bb6db.png",
    gallery: ["/fortnite/bb6db.png"],
    description:
      "Reviva o terror psicológico definitivo em Silent Hill 2. Explore ruas envoltas em névoa e enfrente seus piores medos.",
    platform: "Steam Windows",
    ageRating: {
      label: "Classificação Indicativa: 18 ANOS",
      age: "18",
      color: "#111827",
      description: "Violência extrema e terror psicológico",
    },
    regions: "Brasil, América Latina.",
    rating: 5,
    featured: true,
    technicalDetails: {
      developer: "Bloober Team",
      publisher: "KONAMI",
      releaseDate: "08/10/2024",
      genre: "Terror Psicológico, Sobrevivência",
      languages: "Português (BR), Inglês, Japonês",
    },
    systemRequirements: {
      minimum: [
        "SO: Windows 10 x64",
        "Processador: Intel Core i7-6700K / Ryzen 5 3600",
        "Memória: 16 GB de RAM",
        "Placa de vídeo: GTX 1070 Ti / RX 5700",
        "Armazenamento: 50 GB SSD",
      ],
      recommended: [
        "SO: Windows 11 x64",
        "Processador: Intel Core i7-8700K / Ryzen 5 3600X",
        "Memória: 16 GB de RAM",
        "Placa de vídeo: RTX 2080 / RX 6800XT",
        "Armazenamento: 50 GB SSD",
      ],
    },
    reviews: [
      {
        id: "r3",
        author: "Rafael T.",
        rating: 5,
        date: "20/11/2026",
        comment: "Remake impecável, atmosfera assustadora do início ao fim.",
      },
    ],
  },
  {
    id: "project-zomboid",
    slug: "project-zomboid",
    name: "Project Zomboid",
    category: "Jogos",
    price: 45.0,
    originalPrice: 59.99,
    image: "/fortnite/a3e52.png",
    description:
      "Sobreviva ao apocalipse zumbi mais realista e profundo já criado. Construa abrigos, gerencie recursos e lute pela vida.",
    platform: "Steam Windows",
    ageRating: {
      label: "Classificação Indicativa: 16 ANOS",
      age: "16",
      color: "#dc2626",
      description: "Violência e temas sensíveis",
    },
    regions: "Brasil, Chile, Colômbia, México e Peru.",
    rating: 5,
    technicalDetails: {
      developer: "The Indie Stone",
      publisher: "The Indie Stone",
      releaseDate: "08/11/2013",
      genre: "Sobrevivência, RPG, Sandbox",
      languages: "Português (BR), Inglês",
    },
    systemRequirements: {
      minimum: [
        "SO: Windows 10 (64-bit)",
        "Processador: Intel 2.77GHz Quad-core",
        "Memória: 8 GB de RAM",
        "Placa de vídeo: 2 GB VRAM dedicada",
        "Armazenamento: 5 GB",
      ],
      recommended: [
        "SO: Windows 10/11 (64-bit)",
        "Processador: Intel Core i5",
        "Memória: 16 GB de RAM",
        "Placa de vídeo: GTX 1060",
        "Armazenamento: 5 GB SSD",
      ],
    },
    reviews: [],
  },
  {
    id: "dead-cells",
    slug: "dead-cells",
    name: "Dead Cells",
    category: "Jogos",
    price: 25.0,
    originalPrice: 47.49,
    image: "/fortnite/6ff04.png",
    description:
      "Um roguelite de ação frenético em um castelo em constante mutação. Mate, morra, aprenda e repita.",
    platform: "Steam Windows",
    ageRating: {
      label: "Classificação Indicativa: 12 ANOS",
      age: "12",
      color: "#eab308",
      description: "Violência moderada",
    },
    regions: "Brasil, Chile, Colômbia, México e Peru.",
    rating: 5,
    technicalDetails: {
      developer: "Motion Twin",
      publisher: "Motion Twin",
      releaseDate: "07/08/2018",
      genre: "Roguelite, Ação, Plataforma",
      languages: "Português (BR), Inglês",
    },
    systemRequirements: {
      minimum: [
        "SO: Windows 7+",
        "Processador: Intel i5+",
        "Memória: 2 GB de RAM",
        "Placa de vídeo: Nvidia 450 GTS",
        "Armazenamento: 500 MB",
      ],
      recommended: [
        "SO: Windows 10",
        "Processador: Intel i5+",
        "Memória: 4 GB de RAM",
        "Placa de vídeo: Nvidia GTX 460",
        "Armazenamento: 1 GB",
      ],
    },
    reviews: [],
  },
  {
    id: "mina",
    slug: "mina",
    name: "Mina",
    category: "Ação",
    price: 88.0,
    originalPrice: 119.9,
    image: "/fortnite/66a47.png",
    description:
      "Ação intensa e combate acelerado em cenários sombrios cheios de desafios e chefes memoráveis.",
    platform: "Steam Windows",
    ageRating: {
      label: "Classificação Indicativa: 12 ANOS",
      age: "12",
      color: "#eab308",
      description: "Violência fantasiosa",
    },
    regions: "Brasil, América Latina.",
    rating: 4,
    technicalDetails: {
      developer: "Yacht Club Games",
      publisher: "Yacht Club Games",
      releaseDate: "2026",
      genre: "Ação, Aventura",
      languages: "Português (BR), Inglês",
    },
    systemRequirements: {
      minimum: ["SO: Windows 10", "Memória: 4 GB RAM", "Armazenamento: 2 GB"],
      recommended: ["SO: Windows 11", "Memória: 8 GB RAM", "Armazenamento: 2 GB"],
    },
    reviews: [],
  },
  {
    id: "blood-strike",
    slug: "blood-strike",
    name: "Blood Strike",
    category: "Ação",
    price: 100.0,
    originalPrice: 129.9,
    image: "/fortnite/2d88e.png",
    description:
      "Pacote premium de ação competitiva com operadores exclusivos, skins lendárias e combate tático veloz.",
    platform: "Steam Windows",
    ageRating: {
      label: "Classificação Indicativa: 14 ANOS",
      age: "14",
      color: "#f97316",
      description: "Violência e compras no jogo",
    },
    regions: "Global",
    rating: 4,
    technicalDetails: {
      developer: "NetEase Games",
      publisher: "NetEase Games",
      releaseDate: "2024",
      genre: "FPS, Ação, Battle Royale",
      languages: "Português (BR), Inglês, Espanhol",
    },
    systemRequirements: {
      minimum: ["SO: Windows 10", "Memória: 8 GB RAM", "Armazenamento: 15 GB"],
      recommended: ["SO: Windows 11", "Memória: 16 GB RAM", "Armazenamento: 15 GB SSD"],
    },
    reviews: [],
  },
  {
    id: "final-fantasy",
    slug: "final-fantasy",
    name: "Final Fantasy",
    category: "Ação",
    price: 70.0,
    originalPrice: 149.9,
    image: "/fortnite/b7ffc.png",
    description:
      "Embarque em uma jornada lendária repleta de magia, invocações épicas e uma história inesquecível.",
    platform: "Steam Windows",
    ageRating: {
      label: "Classificação Indicativa: 14 ANOS",
      age: "14",
      color: "#f97316",
      description: "Violência fantasiosa",
    },
    regions: "Brasil, Chile, Colômbia, México e Peru.",
    rating: 5,
    featured: true,
    technicalDetails: {
      developer: "Square Enix",
      publisher: "Square Enix",
      releaseDate: "2023",
      genre: "RPG de Ação",
      languages: "Português (BR), Inglês, Japonês",
    },
    systemRequirements: {
      minimum: ["SO: Windows 10", "Memória: 16 GB RAM", "Armazenamento: 60 GB"],
      recommended: ["SO: Windows 11", "Memória: 16 GB RAM", "Armazenamento: 60 GB SSD"],
    },
    reviews: [],
  },
  {
    id: "nioh",
    slug: "nioh",
    name: "Nioh",
    category: "Ação",
    price: 250.0,
    originalPrice: 299.9,
    image: "/fortnite/24875.png",
    description:
      "Domine a arte da espada em um Japão feudal sombrio repleto de yokais e duelos desafiadores.",
    platform: "Steam Windows",
    ageRating: {
      label: "Classificação Indicativa: 18 ANOS",
      age: "18",
      color: "#111827",
      description: "Violência extrema",
    },
    regions: "Brasil, América Latina.",
    rating: 5,
    technicalDetails: {
      developer: "Team NINJA",
      publisher: "KOEI TECMO",
      releaseDate: "2021",
      genre: "Soulslike, Ação, RPG",
      languages: "Português (BR), Inglês",
    },
    systemRequirements: {
      minimum: ["SO: Windows 10", "Memória: 8 GB RAM", "Armazenamento: 75 GB"],
      recommended: ["SO: Windows 11", "Memória: 16 GB RAM", "Armazenamento: 75 GB SSD"],
    },
    reviews: [],
  },
  {
    id: "subnautica",
    slug: "subnautica",
    name: "Subnautica",
    category: "Terror",
    price: 50.0,
    originalPrice: 89.99,
    image: "/fortnite/27055.png",
    description:
      "Mergulhe nas profundezas de um planeta oceânico alienígena. Construa bases submarinas e descubra segredos abissais.",
    platform: "Steam Windows",
    ageRating: {
      label: "Classificação Indicativa: 10 ANOS",
      age: "10",
      color: "#0ea5e9",
      description: "Medo e sobrevivência",
    },
    regions: "Brasil, Chile, Colômbia, México e Peru.",
    rating: 5,
    technicalDetails: {
      developer: "Unknown Worlds",
      publisher: "Unknown Worlds",
      releaseDate: "23/01/2018",
      genre: "Sobrevivência, Exploração, Terror",
      languages: "Português (BR), Inglês",
    },
    systemRequirements: {
      minimum: ["SO: Windows 10", "Memória: 8 GB RAM", "Armazenamento: 20 GB"],
      recommended: ["SO: Windows 10/11", "Memória: 16 GB RAM", "Armazenamento: 20 GB SSD"],
    },
    reviews: [],
  },
  {
    id: "marvel-contest",
    slug: "marvel-contest",
    name: "Marvel Contest",
    category: "Terror",
    price: 100.0,
    image: "/fortnite/87b41.png",
    description:
      "Monte sua equipe de heróis e vilões em batalhas épicas com gráficos impressionantes e eventos exclusivos.",
    platform: "Steam Windows",
    ageRating: {
      label: "Classificação Indicativa: 12 ANOS",
      age: "12",
      color: "#eab308",
      description: "Violência fantasiosa",
    },
    regions: "Global",
    rating: 4,
    technicalDetails: {
      developer: "Kabam",
      publisher: "Marvel Games",
      releaseDate: "2024",
      genre: "Luta, Ação",
      languages: "Português (BR), Inglês",
    },
    systemRequirements: {
      minimum: ["SO: Windows 10", "Memória: 8 GB RAM", "Armazenamento: 10 GB"],
      recommended: ["SO: Windows 11", "Memória: 16 GB RAM", "Armazenamento: 10 GB"],
    },
    reviews: [],
  },
  {
    id: "resident-evil",
    slug: "resident-evil",
    name: "Resident Evil",
    category: "Terror",
    price: 130.0,
    originalPrice: 199.9,
    image: "/fortnite/7ba0c.png",
    description:
      "Sobrevivência pura contra hordas infectadas em um clássico moderno do survival horror.",
    platform: "Steam Windows",
    ageRating: {
      label: "Classificação Indicativa: 18 ANOS",
      age: "18",
      color: "#111827",
      description: "Violência extrema e terror",
    },
    regions: "Brasil, América Latina.",
    rating: 5,
    featured: true,
    technicalDetails: {
      developer: "CAPCOM",
      publisher: "CAPCOM",
      releaseDate: "24/03/2023",
      genre: "Survival Horror, Ação",
      languages: "Português (BR), Inglês",
    },
    systemRequirements: {
      minimum: ["SO: Windows 10", "Memória: 8 GB RAM", "Armazenamento: 58 GB"],
      recommended: ["SO: Windows 11", "Memória: 16 GB RAM", "Armazenamento: 58 GB SSD"],
    },
    reviews: [],
  },
  {
    id: "rift",
    slug: "rift",
    name: "Rift",
    category: "Terror",
    price: 70.0,
    image: "/fortnite/60731.png",
    description:
      "Enfrente fendas dimensionais e criaturas sombrias em uma jornada cooperativa intensa.",
    platform: "Steam Windows",
    ageRating: {
      label: "Classificação Indicativa: 14 ANOS",
      age: "14",
      color: "#f97316",
      description: "Violência e suspense",
    },
    regions: "Brasil, América Latina.",
    rating: 4,
    technicalDetails: {
      developer: "Trion Worlds",
      publisher: "Gamigo",
      releaseDate: "2022",
      genre: "Ação, Fantasia Sombria",
      languages: "Inglês, Espanhol",
    },
    systemRequirements: {
      minimum: ["SO: Windows 10", "Memória: 8 GB RAM", "Armazenamento: 15 GB"],
      recommended: ["SO: Windows 10", "Memória: 16 GB RAM", "Armazenamento: 15 GB"],
    },
    reviews: [],
  },
  {
    id: "where-winds-meet",
    slug: "where-winds-meet",
    name: "Where Winds Meet",
    category: "RPGS",
    price: 30.0,
    originalPrice: 59.9,
    image: "/fortnite/d0f66.png",
    description:
      "RPG de mundo aberto ambientado na China antiga com artes marciais fluidas e liberdade total de escolhas.",
    platform: "Steam Windows",
    ageRating: {
      label: "Classificação Indicativa: 14 ANOS",
      age: "14",
      color: "#f97316",
      description: "Violência",
    },
    regions: "Brasil, América Latina.",
    rating: 5,
    technicalDetails: {
      developer: "Everstone Studio",
      publisher: "NetEase Games",
      releaseDate: "2025",
      genre: "RPG, Mundo Aberto, Ação",
      languages: "Português (BR), Inglês",
    },
    systemRequirements: {
      minimum: ["SO: Windows 10", "Memória: 16 GB RAM", "Armazenamento: 60 GB"],
      recommended: ["SO: Windows 11", "Memória: 32 GB RAM", "Armazenamento: 60 GB SSD"],
    },
    reviews: [],
  },
  {
    id: "immortals",
    slug: "immortals",
    name: "Immortals",
    category: "RPGS",
    price: 100.0,
    originalPrice: 149.9,
    image: "/fortnite/1affe.png",
    description:
      "Aventura mitológica vibrante onde você enfrenta deuses e monstros em um mundo colorido e cheio de enigmas.",
    platform: "Steam Windows",
    ageRating: {
      label: "Classificação Indicativa: 12 ANOS",
      age: "12",
      color: "#eab308",
      description: "Violência fantasiosa",
    },
    regions: "Brasil, América Latina.",
    rating: 4,
    technicalDetails: {
      developer: "Ubisoft Quebec",
      publisher: "Ubisoft",
      releaseDate: "2020",
      genre: "RPG, Aventura",
      languages: "Português (BR), Inglês",
    },
    systemRequirements: {
      minimum: ["SO: Windows 10", "Memória: 8 GB RAM", "Armazenamento: 28 GB"],
      recommended: ["SO: Windows 10", "Memória: 16 GB RAM", "Armazenamento: 28 GB SSD"],
    },
    reviews: [],
  },
  {
    id: "stardew-valley",
    slug: "stardew-valley",
    name: "Stardew Valley",
    category: "RPGS",
    price: 24.99,
    originalPrice: 39.99,
    image: "/fortnite/57a28.png",
    description:
      "Construa a fazenda dos seus sonhos, faça amizades na vila, explore cavernas e viva no seu próprio ritmo.",
    platform: "Steam Windows",
    ageRating: {
      label: "Classificação Indicativa: LIVRE",
      age: "L",
      color: "#16a34a",
      description: "Livre para todos os públicos",
    },
    regions: "Brasil, Chile, Colômbia, México e Peru.",
    rating: 5,
    technicalDetails: {
      developer: "ConcernedApe",
      publisher: "ConcernedApe",
      releaseDate: "26/02/2016",
      genre: "RPG, Simulação, Indie",
      languages: "Português (BR), Inglês",
    },
    systemRequirements: {
      minimum: ["SO: Windows 7+", "Memória: 2 GB RAM", "Armazenamento: 500 MB"],
      recommended: ["SO: Windows 10", "Memória: 4 GB RAM", "Armazenamento: 500 MB"],
    },
    reviews: [],
  },
  {
    id: "diablo",
    slug: "diablo",
    name: "Diablo",
    category: "RPGS",
    price: 70.0,
    originalPrice: 129.9,
    image: "/fortnite/9985d.png",
    description:
      "Enfrente legiões demoníacas em masmorras sombrias, colete equipamentos lendários e salve Santuário.",
    platform: "Steam Windows",
    ageRating: {
      label: "Classificação Indicativa: 16 ANOS",
      age: "16",
      color: "#dc2626",
      description: "Violência e temas sombrios",
    },
    regions: "Brasil, América Latina.",
    rating: 5,
    technicalDetails: {
      developer: "Blizzard Entertainment",
      publisher: "Blizzard Entertainment",
      releaseDate: "2023",
      genre: "ARPG, Fantasia Sombria",
      languages: "Português (BR), Inglês",
    },
    systemRequirements: {
      minimum: ["SO: Windows 10", "Memória: 8 GB RAM", "Armazenamento: 45 GB"],
      recommended: ["SO: Windows 11", "Memória: 16 GB RAM", "Armazenamento: 45 GB SSD"],
    },
    reviews: [],
  },
];

export const VBUCKS_PACKS: Product[] = [
  { id: "vbucks-100", slug: "vbucks-100", name: "100 V-Bucks", category: "Moedas", price: 9.99, image: "/currencies/fortnite-vbucks.jpg", description: "Pacote digital de 100 V-Bucks para Fortnite com entrega imediata.", platform: "Epic Games / Multiplataforma", ageRating: { label: "Classificação Indicativa: 12 ANOS", age: "12", color: "#eab308", description: "Violência fantasiosa" }, regions: "Brasil", rating: 5, technicalDetails: { developer: "Epic Games", publisher: "Epic Games", releaseDate: "2026", genre: "Moeda Virtual", languages: "Português (BR)" }, systemRequirements: { minimum: ["Conta Epic Games ativa"], recommended: ["Conta Epic Games ativa"] }, reviews: [] },
  { id: "vbucks-280", slug: "vbucks-280", name: "280 V-Bucks", category: "Moedas", price: 24.99, image: "/currencies/fortnite-vbucks.jpg", description: "Pacote digital de 280 V-Bucks para Fortnite com entrega imediata.", platform: "Epic Games / Multiplataforma", ageRating: { label: "Classificação Indicativa: 12 ANOS", age: "12", color: "#eab308", description: "Violência fantasiosa" }, regions: "Brasil", rating: 5, technicalDetails: { developer: "Epic Games", publisher: "Epic Games", releaseDate: "2026", genre: "Moeda Virtual", languages: "Português (BR)" }, systemRequirements: { minimum: ["Conta Epic Games ativa"], recommended: ["Conta Epic Games ativa"] }, reviews: [] },
  { id: "vbucks-600", slug: "vbucks-600", name: "600 V-Bucks", category: "Moedas", price: 49.99, image: "/currencies/fortnite-vbucks.jpg", description: "Pacote digital de 600 V-Bucks para Fortnite com entrega imediata.", platform: "Epic Games / Multiplataforma", ageRating: { label: "Classificação Indicativa: 12 ANOS", age: "12", color: "#eab308", description: "Violência fantasiosa" }, regions: "Brasil", rating: 5, technicalDetails: { developer: "Epic Games", publisher: "Epic Games", releaseDate: "2026", genre: "Moeda Virtual", languages: "Português (BR)" }, systemRequirements: { minimum: ["Conta Epic Games ativa"], recommended: ["Conta Epic Games ativa"] }, reviews: [] },
  { id: "vbucks-1200", slug: "vbucks-1200", name: "1.200 V-Bucks", category: "Moedas", price: 89.99, image: "/currencies/fortnite-vbucks.jpg", description: "Pacote digital de 1.200 V-Bucks para Fortnite com entrega imediata.", platform: "Epic Games / Multiplataforma", ageRating: { label: "Classificação Indicativa: 12 ANOS", age: "12", color: "#eab308", description: "Violência fantasiosa" }, regions: "Brasil", rating: 5, technicalDetails: { developer: "Epic Games", publisher: "Epic Games", releaseDate: "2026", genre: "Moeda Virtual", languages: "Português (BR)" }, systemRequirements: { minimum: ["Conta Epic Games ativa"], recommended: ["Conta Epic Games ativa"] }, reviews: [] },
  { id: "vbucks-1600", slug: "vbucks-1600", name: "1.600 V-Bucks", category: "Moedas", price: 139.99, image: "/currencies/fortnite-vbucks.jpg", description: "Pacote digital de 1.600 V-Bucks para Fortnite com entrega imediata.", platform: "Epic Games / Multiplataforma", ageRating: { label: "Classificação Indicativa: 12 ANOS", age: "12", color: "#eab308", description: "Violência fantasiosa" }, regions: "Brasil", rating: 5, technicalDetails: { developer: "Epic Games", publisher: "Epic Games", releaseDate: "2026", genre: "Moeda Virtual", languages: "Português (BR)" }, systemRequirements: { minimum: ["Conta Epic Games ativa"], recommended: ["Conta Epic Games ativa"] }, reviews: [] },
  { id: "vbucks-2000", slug: "vbucks-2000", name: "2.000 V-Bucks", category: "Moedas", price: 174.99, image: "/currencies/fortnite-vbucks.jpg", description: "Pacote digital de 2.000 V-Bucks para Fortnite com entrega imediata.", platform: "Epic Games / Multiplataforma", ageRating: { label: "Classificação Indicativa: 12 ANOS", age: "12", color: "#eab308", description: "Violência fantasiosa" }, regions: "Brasil", rating: 5, technicalDetails: { developer: "Epic Games", publisher: "Epic Games", releaseDate: "2026", genre: "Moeda Virtual", languages: "Português (BR)" }, systemRequirements: { minimum: ["Conta Epic Games ativa"], recommended: ["Conta Epic Games ativa"] }, reviews: [] },
  { id: "vbucks-3000", slug: "vbucks-3000", name: "3.000 V-Bucks", category: "Moedas", price: 249.99, image: "/currencies/fortnite-vbucks.jpg", description: "Pacote digital de 3.000 V-Bucks para Fortnite com entrega imediata.", platform: "Epic Games / Multiplataforma", ageRating: { label: "Classificação Indicativa: 12 ANOS", age: "12", color: "#eab308", description: "Violência fantasiosa" }, regions: "Brasil", rating: 5, technicalDetails: { developer: "Epic Games", publisher: "Epic Games", releaseDate: "2026", genre: "Moeda Virtual", languages: "Português (BR)" }, systemRequirements: { minimum: ["Conta Epic Games ativa"], recommended: ["Conta Epic Games ativa"] }, reviews: [] },
  { id: "vbucks-5000", slug: "vbucks-5000", name: "5.000 V-Bucks", category: "Moedas", price: 399.99, image: "/currencies/fortnite-vbucks.jpg", description: "Pacote digital de 5.000 V-Bucks para Fortnite com entrega imediata.", platform: "Epic Games / Multiplataforma", ageRating: { label: "Classificação Indicativa: 12 ANOS", age: "12", color: "#eab308", description: "Violência fantasiosa" }, regions: "Brasil", rating: 5, technicalDetails: { developer: "Epic Games", publisher: "Epic Games", releaseDate: "2026", genre: "Moeda Virtual", languages: "Português (BR)" }, systemRequirements: { minimum: ["Conta Epic Games ativa"], recommended: ["Conta Epic Games ativa"] }, reviews: [] },
  { id: "vbucks-10000", slug: "vbucks-10000", name: "10.000 V-Bucks", category: "Moedas", price: 774.99, image: "/currencies/fortnite-vbucks.jpg", description: "Pacote digital de 10.000 V-Bucks para Fortnite com entrega imediata.", platform: "Epic Games / Multiplataforma", ageRating: { label: "Classificação Indicativa: 12 ANOS", age: "12", color: "#eab308", description: "Violência fantasiosa" }, regions: "Brasil", rating: 5, technicalDetails: { developer: "Epic Games", publisher: "Epic Games", releaseDate: "2026", genre: "Moeda Virtual", languages: "Português (BR)" }, systemRequirements: { minimum: ["Conta Epic Games ativa"], recommended: ["Conta Epic Games ativa"] }, reviews: [] },
];

export interface GameCurrency {
  slug: string;
  gameName: string;
  currencyName: string;
  logo: string;
  banner: string;
  packs: Product[];
}

function makeCurrencyPack(
  gameSlug: string,
  gameName: string,
  currencyName: string,
  amount: string,
  price: number,
  image: string
): Product {
  return {
    id: `${gameSlug}-${amount.replace(/\D/g, "")}`,
    slug: `${gameSlug}-${amount.replace(/\D/g, "")}`,
    name: `${amount} ${currencyName}`,
    category: "Moedas",
    price,
    image,
    description: `Pacote digital de ${amount} ${currencyName} para ${gameName} com entrega imediata.`,
    platform: `${gameName} / Digital`,
    ageRating: {
      label: "Classificação Indicativa: LIVRE",
      age: "L",
      color: "#16a34a",
      description: "Código digital",
    },
    regions: "Brasil",
    rating: 5,
    technicalDetails: {
      developer: gameName,
      publisher: gameName,
      releaseDate: "2026",
      genre: "Moeda Virtual",
      languages: "Português (BR)",
    },
    systemRequirements: {
      minimum: [`Conta ${gameName} ativa`],
      recommended: [`Conta ${gameName} ativa`],
    },
    reviews: [],
  };
}

export const GAME_CURRENCIES: GameCurrency[] = [
  {
    slug: "fortnite",
    gameName: "Fortnite",
    currencyName: "V-Bucks",
    logo: "/currencies/fortnite-vbucks.jpg",
    banner: "/currencies/fortnite-vbucks.jpg",
    packs: VBUCKS_PACKS,
  },
  {
    slug: "roblox",
    gameName: "Roblox",
    currencyName: "Robux",
    logo: "/currencies/roblox-robux.jpg",
    banner: "/currencies/roblox-robux.jpg",
    packs: [
      makeCurrencyPack("roblox", "Roblox", "Robux", "400", 24.99, "/currencies/roblox-robux.jpg"),
      makeCurrencyPack("roblox", "Roblox", "Robux", "800", 49.99, "/currencies/roblox-robux.jpg"),
      makeCurrencyPack("roblox", "Roblox", "Robux", "1.700", 99.99, "/currencies/roblox-robux.jpg"),
      makeCurrencyPack("roblox", "Roblox", "Robux", "4.500", 249.99, "/currencies/roblox-robux.jpg"),
    ],
  },
  {
    slug: "valorant",
    gameName: "Valorant",
    currencyName: "Valorant Points",
    logo: "/currencies/valorant-vp.jpg",
    banner: "/currencies/valorant-vp.jpg",
    packs: [
      makeCurrencyPack("valorant", "Valorant", "VP", "475", 18.9, "/currencies/valorant-vp.jpg"),
      makeCurrencyPack("valorant", "Valorant", "VP", "1.000", 36.9, "/currencies/valorant-vp.jpg"),
      makeCurrencyPack("valorant", "Valorant", "VP", "2.050", 72.9, "/currencies/valorant-vp.jpg"),
      makeCurrencyPack("valorant", "Valorant", "VP", "5.350", 179.9, "/currencies/valorant-vp.jpg"),
    ],
  },
  {
    slug: "lol",
    gameName: "League of Legends",
    currencyName: "Riot Points",
    logo: "/currencies/lol-rp.jpg",
    banner: "/currencies/lol-rp.jpg",
    packs: [
      makeCurrencyPack("lol", "League of Legends", "RP", "575", 16.9, "/currencies/lol-rp.jpg"),
      makeCurrencyPack("lol", "League of Legends", "RP", "1.380", 39.9, "/currencies/lol-rp.jpg"),
      makeCurrencyPack("lol", "League of Legends", "RP", "2.800", 79.9, "/currencies/lol-rp.jpg"),
      makeCurrencyPack("lol", "League of Legends", "RP", "6.500", 179.9, "/currencies/lol-rp.jpg"),
    ],
  },
  {
    slug: "free-fire",
    gameName: "Free Fire",
    currencyName: "Diamantes",
    logo: "/currencies/freefire-diamonds.jpg",
    banner: "/currencies/freefire-diamonds.jpg",
    packs: [
      makeCurrencyPack("free-fire", "Free Fire", "Diamantes", "100", 4.99, "/currencies/freefire-diamonds.jpg"),
      makeCurrencyPack("free-fire", "Free Fire", "Diamantes", "310", 14.99, "/currencies/freefire-diamonds.jpg"),
      makeCurrencyPack("free-fire", "Free Fire", "Diamantes", "520", 24.99, "/currencies/freefire-diamonds.jpg"),
      makeCurrencyPack("free-fire", "Free Fire", "Diamantes", "1.060", 49.99, "/currencies/freefire-diamonds.jpg"),
    ],
  },
  {
    slug: "overwatch",
    gameName: "Overwatch 2",
    currencyName: "Overwatch Coins",
    logo: "/currencies/overwatch-coins.jpg",
    banner: "/currencies/overwatch-coins.jpg",
    packs: [
      makeCurrencyPack("overwatch", "Overwatch 2", "Coins", "500", 23.0, "/currencies/overwatch-coins.jpg"),
      makeCurrencyPack("overwatch", "Overwatch 2", "Coins", "1.000", 46.0, "/currencies/overwatch-coins.jpg"),
      makeCurrencyPack("overwatch", "Overwatch 2", "Coins", "2.200", 92.0, "/currencies/overwatch-coins.jpg"),
      makeCurrencyPack("overwatch", "Overwatch 2", "Coins", "5.700", 229.0, "/currencies/overwatch-coins.jpg"),
    ],
  },
];

export function formatPrice(value: number): string {
  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}
