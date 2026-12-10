import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/admin", "/api/", "/checkout/", "/pagamento/"],
    },
    sitemap: "https://major-site-loja.vercel.app/sitemap.xml",
  };
}
