import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://major-site-loja.vercel.app";
  const routes = [
    "",
    "/produtos",
    "/moedas",
    "/vbucks",
    "/sobre",
    "/formas-de-pagamento",
    "/suporte",
    "/acessibilidade",
    "/termos",
    "/seguranca",
  ];

  return routes.map((route) => ({
    url: `${base}${route}`,
    changeFrequency: route === "" || route === "/produtos" ? "daily" : "monthly",
    priority: route === "" ? 1 : 0.7,
  }));
}
