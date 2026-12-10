import Link from "next/link";
import { Accessibility, CheckCircle2, Eye, Keyboard, Mail, MonitorSmartphone } from "lucide-react";
import { Header } from "@/app/components/layout/Header";
import { Footer } from "@/app/components/layout/Footer";

const FEATURES = [
  {
    icon: Keyboard,
    title: "Navegação por Teclado",
    description:
      "Menus, formulários, botões e links podem ser percorridos utilizando apenas o teclado (Tab, Shift+Tab, Enter e Espaço).",
  },
  {
    icon: Eye,
    title: "Contraste e Legibilidade",
    description:
      "Paleta de cores planejada para manter alto contraste entre textos, botões de ação e fundos, facilitando a leitura.",
  },
  {
    icon: MonitorSmartphone,
    title: "Layout Responsivo e Zoom",
    description:
      "Interface adaptada para diferentes tamanhos de tela e compatível com ampliação do navegador sem perda de conteúdo.",
  },
  {
    icon: CheckCircle2,
    title: "Estrutura Semântica",
    description:
      "Uso de cabeçalhos hierárquicos, rótulos descritivos em formulários e textos alternativos em imagens essenciais.",
  },
];

export default function AcessibilidadePage() {
  return (
    <main className="flex min-h-screen flex-col bg-[#071615] text-white">
      <Header />

      <section className="mx-auto w-full max-w-[1040px] flex-1 px-4 py-12">
        <div className="mb-10 flex items-center gap-3">
          <Accessibility size={36} className="text-[#eab308]" />
          <div>
            <h1 className="text-3xl font-extrabold">Acessibilidade</h1>
            <p className="text-sm text-white/90">
              Nosso compromisso em tornar a MEJOR Games acessível para todos os jogadores.
            </p>
          </div>
        </div>

        <div className="mb-8 rounded-xl bg-[#0f2927] p-6 shadow-xl sm:p-8">
          <h2 className="text-xl font-bold text-[#eab308]">Compromisso com a Inclusão Digital</h2>
          <p className="mt-3 leading-relaxed text-white/90">
            Acreditamos que jogar e comprar jogos online deve ser uma experiência simples para todas
            as pessoas, independentemente de suas habilidades visuais, auditivas, motoras ou
            cognitivas. Trabalhamos continuamente para alinhar nossa plataforma às diretrizes de
            acessibilidade <strong className="text-[#eab308]">WCAG 2.1 (nível AA)</strong> e às
            boas práticas da Lei Brasileira de Inclusão (LBI).
          </p>
        </div>

        <h2 className="mb-4 text-xl font-bold text-[#eab308]">Recursos Implementados</h2>
        <div className="grid gap-5 sm:grid-cols-2">
          {FEATURES.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="rounded-xl bg-[#0f2927] p-6 shadow-xl">
                <div className="mb-3 flex items-center gap-3">
                  <span className="grid size-10 place-items-center rounded-lg bg-[#071615] text-[#eab308]">
                    <Icon size={20} />
                  </span>
                  <h3 className="text-lg font-bold">{item.title}</h3>
                </div>
                <p className="text-sm leading-relaxed text-white/85">{item.description}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-8 rounded-xl bg-[#0f2927] p-6 shadow-xl sm:p-8">
          <h2 className="text-xl font-bold text-[#eab308]">Encontrou alguma barreira?</h2>
          <p className="mt-2 text-sm leading-relaxed text-white/85">
            Se você teve dificuldade para navegar em alguma página, usar leitor de tela ou concluir
            um pedido, avise nossa equipe. Seu feedback é essencial para melhorarmos continuamente.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-4">
            <Link
              href="/suporte"
              className="rounded-md bg-[#eab308] px-5 py-2.5 text-sm font-extrabold text-[#071615] transition hover:brightness-110"
            >
              Reportar na Central de Suporte
            </Link>
            <span className="flex items-center gap-2 text-sm text-white/85">
              <Mail size={16} className="text-[#eab308]" />
              acessibilidade@mejorgames.com
            </span>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
