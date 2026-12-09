import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Toaster } from "react-hot-toast";
import { StoreProvider } from "@/context/StoreContext";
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
  title: "MEJOR | Loja de Jogos & V-Bucks",
  description: "Loja digital de jogos, chaves Steam e pacotes de V-Bucks",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#002c2b] text-white">
        <StoreProvider>
          {children}
          <Toaster
            position="bottom-right"
            toastOptions={{
              style: {
                background: "#076461",
                color: "#ffffff",
                border: "1px solid rgba(255, 188, 17, 0.35)",
              },
            }}
          />
        </StoreProvider>
      </body>
    </html>
  );
}
