import Link from "next/link";
import { Award, Gamepad2, Globe, Headphones, ShieldCheck, Zap } from "lucide-react";
import { Header } from "@/app/components/layout/Header";
import { Footer } from "@/app/components/layout/Footer";

const PILLARS = [
  {
    icon: Zap,
    title: "Entrega Imediata",
    description:
      "Assim que o pagamento é confirmado, sua chave digital ou gift card é liberado automaticamente na sua conta.",
  },
  {
    icon: ShieldCheck,
    title: "100% Oficial e Seguro",
    description:
      "Trabalhamos exclusivamente com distribuidores autorizados, garantindo chaves legítimas e livres de riscos.",
  },
  {
    icon: Award,
    title: "Preços Competitivos",
    description:
      "Ofertas semanais, combos especiais e promoções exclusivas para você expandir sua biblioteca gastando menos.",
  },
  {
    icon: Headphones,
    title: "Suporte Dedicado",
    description:
      "Atendimento humano em português para ajudar na ativação, dúvidas sobre plataformas e acompanhamento de pedidos.",
  },
];

export default function SobrePage() {
  return (
    <main className="flex min-h-screen flex-col bg-[#002c2b] text-white">
      <Header />

      <section className="mx-auto w-full max-w-[1040px] flex-1 px-4 py-12">
        <div className="mb-10 flex items-center gap-3">
          <Gamepad2 size={36} className="text-[#ffbc11]" />
          <div>
            <h1 className="text-3xl font-extrabold">Sobre a Mejor</h1>
            <p className="text-sm text-white/75">
              Sua loja brasileira de jogos digitais, moedas e gift cards.
            </p>
          </div>
        </div>

        <div className="mb-8 rounded-xl bg-[#076461] p-6 shadow-xl sm:p-8">
          <h2 className="text-xl font-bold text-[#ffbc11]">Nossa História e Missão</h2>
          <p className="mt-3 leading-relaxed text-white/90">
            A <strong className="text-[#ffbc11]">MEJOR Games</strong> nasceu da paixão por videogames
            e do desejo de oferecer uma experiência de compra rápida, transparente e acessível para
            jogadores de todo o Brasil. Reunimos em um só lugar os principais lançamentos, clássicos
            indispensáveis, moedas in-game e gift cards para PC, PlayStation, Xbox e Nintendo.
          </p>
          <p className="mt-3 leading-relaxed text-white/85">
            Nosso compromisso vai além da venda: queremos que cada jogador tenha segurança total do
            carrinho até a ativação da chave, com métodos de pagamento locais e suporte ágil sempre
            que precisar.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <div className="rounded-lg bg-[#002c2b]/70 p-4 text-center">
              <p className="text-2xl font-extrabold text-[#ffbc11]">+500</p>
              <p className="mt-1 text-xs text-white/75">Títulos, DLCs e Gift Cards</p>
            </div>
            <div className="rounded-lg bg-[#002c2b]/70 p-4 text-center">
              <p className="text-2xl font-extrabold text-[#ffbc11]">100%</p>
              <p className="mt-1 text-xs text-white/75">Chaves Oficiais e Verificadas</p>
            </div>
            <div className="rounded-lg bg-[#002c2b]/70 p-4 text-center">
              <p className="text-2xl font-extrabold text-[#ffbc11]">24/7</p>
              <p className="mt-1 text-xs text-white/75">Entrega Digital Automatizada</p>
            </div>
          </div>
        </div>

        <h2 className="mb-4 text-xl font-bold text-[#ffbc11]">Por que escolher a MEJOR?</h2>
        <div className="grid gap-5 sm:grid-cols-2">
          {PILLARS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-xl bg-[#076461] p-6 shadow-xl transition hover:ring-1 hover:ring-[#ffbc11]/50"
              >
                <div className="mb-3 flex items-center gap-3">
                  <span className="grid size-10 place-items-center rounded-lg bg-[#002c2b] text-[#ffbc11]">
                    <Icon size={20} />
                  </span>
                  <h3 className="text-lg font-bold">{item.title}</h3>
                </div>
                <p className="text-sm leading-relaxed text-white/85">{item.description}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-xl border border-[#ffbc11]/30 bg-[#076461] p-6 sm:flex-row sm:items-center">
          <div className="flex items-start gap-3">
            <Globe size={24} className="mt-0.5 shrink-0 text-[#ffbc11]" />
            <div>
              <h3 className="font-bold text-white">Pronto para sua próxima aventura?</h3>
              <p className="text-sm text-white/80">
                Explore nosso catálogo completo ou fale com nossa equipe de suporte.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/produtos"
              className="rounded-md bg-[#ffbc11] px-5 py-2.5 text-sm font-extrabold text-[#002c2b] transition hover:brightness-110"
            >
              Ver catálogo
            </Link>
            <Link
              href="/suporte"
              className="rounded-md border border-white/25 px-5 py-2.5 text-sm font-bold text-white transition hover:border-[#ffbc11] hover:text-[#ffbc11]"
            >
              Falar com suporte
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
