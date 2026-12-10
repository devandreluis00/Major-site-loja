import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Toaster } from "react-hot-toast";
import { StoreProvider } from "@/context/StoreContext";
import { AccessibilityWidget } from "@/app/components/ui/AccessibilityWidget";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "MEJOR Games | Loja de Jogos Digitais, Chaves Steam e V-Bucks",
    template: "%s | MEJOR Games",
  },
  description:
    "Compre jogos digitais para PC, chaves Steam, V-Bucks, Robux, Valorant Points e gift cards com entrega imediata, Pix, Cartão e segurança garantida.",
  keywords: [
    "jogos digitais",
    "chaves steam",
    "comprar v-bucks",
    "robux",
    "valorant points",
    "gift cards",
    "loja de jogos",
    "mejor games",
  ],
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "MEJOR Games",
    title: "MEJOR Games | Jogos Digitais, Chaves Steam e Moedas",
    description:
      "Os melhores preços em jogos digitais, V-Bucks, Robux e gift cards com entrega imediata.",
  },
  twitter: {
    card: "summary_large_image",
    title: "MEJOR Games | Loja de Jogos Digitais",
    description:
      "Jogos digitais, chaves Steam e moedas de jogos online com entrega imediata.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col overflow-x-hidden bg-[#002c2b] text-white">
        <a
          href="#conteudo-principal"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-[#ffbc11] focus:px-4 focus:py-2 focus:font-bold focus:text-[#002c2b]"
        >
          Pular para o conteúdo principal
        </a>
        <StoreProvider>
          <div id="conteudo-principal" className="flex min-h-full flex-1 flex-col">
            {children}
          </div>
          <AccessibilityWidget />
          <Toaster
            position="top-right"
            containerStyle={{ top: 88 }}
            toastOptions={{
              duration: 2000,
              style: {
                background: "#076461",
                color: "#ffffff",
                border: "1px solid rgba(255, 188, 17, 0.35)",
                fontSize: "0.875rem",
              },
            }}
          />
        </StoreProvider>
      </body>
    </html>
  );
}
