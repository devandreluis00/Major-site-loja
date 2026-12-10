import Link from "next/link";
import { KeyRound, Lock, Mail, ShieldCheck, UserCheck } from "lucide-react";
import { Header } from "@/app/components/layout/Header";
import { Footer } from "@/app/components/layout/Footer";

const PILLARS = [
  {
    icon: Lock,
    title: "Criptografia de Ponta a Ponta",
    description:
      "Toda a comunicação entre seu navegador e nossos servidores é protegida por criptografia TLS/SSL, garantindo sigilo dos dados cadastrais e de pagamento.",
  },
  {
    icon: KeyRound,
    title: "Chaves Digitais Oficiais",
    description:
      "Nossas chaves de ativação e gift cards vêm exclusivamente de distribuidores oficiais e ficam protegidas na sua conta autenticada, acessíveis apenas por você.",
  },
  {
    icon: UserCheck,
    title: "Conformidade com a LGPD",
    description:
      "Tratamos seus dados pessoais em estrita conformidade com a Lei Geral de Proteção de Dados (Lei nº 13.709/2018), coletando apenas o necessário para operar sua conta e pedidos.",
  },
];

const LGPD_RIGHTS = [
  "Confirmar a existência de tratamento e acessar seus dados pessoais;",
  "Corrigir dados incompletos, inexatos ou desatualizados;",
  "Solicitar a anonimização, bloqueio ou eliminação de dados desnecessários;",
  "Solicitar a portabilidade dos dados a outro fornecedor de serviço;",
  "Revogar o consentimento para comunicações promocionais a qualquer momento.",
];

export default function SegurancaPage() {
  return (
    <main className="flex min-h-screen flex-col bg-[#071615] text-white">
      <Header />

      <section className="mx-auto w-full max-w-[1040px] flex-1 px-4 py-12">
        <div className="mb-10 flex items-center gap-3">
          <ShieldCheck size={36} className="text-[#eab308]" />
          <div>
            <h1 className="text-3xl font-extrabold">Segurança e Privacidade</h1>
            <p className="text-sm text-white/90">
              Como protegemos seus dados, pagamentos e chaves digitais na MEJOR Games.
            </p>
          </div>
        </div>

        <div className="mb-8 grid gap-5 md:grid-cols-3">
          {PILLARS.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="rounded-xl bg-[#0f2927] p-6 shadow-xl">
                <span className="mb-3 grid size-10 place-items-center rounded-lg bg-[#071615] text-[#eab308]">
                  <Icon size={20} />
                </span>
                <h2 className="text-lg font-bold">{item.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-white/85">{item.description}</p>
              </div>
            );
          })}
        </div>

        <div className="space-y-6">
          <article className="rounded-xl bg-[#0f2927] p-6 shadow-xl sm:p-8">
            <h2 className="text-xl font-bold text-[#eab308]">
              Quais dados coletamos e como utilizamos
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-white/90">
              Coletamos informações cadastrais básicas (nome, e-mail e dados necessários para
              emissão fiscal e prevenção a fraudes), histórico de pedidos e preferências de
              navegação (cookies essenciais). Nunca vendemos seus dados pessoais a terceiros.
            </p>
          </article>

          <article className="rounded-xl bg-[#0f2927] p-6 shadow-xl sm:p-8">
            <h2 className="text-xl font-bold text-[#eab308]">Seus Direitos pela LGPD</h2>
            <p className="mt-2 text-sm text-white/85">
              Como titular de dados pessoais, você pode exercer a qualquer momento os seguintes
              direitos:
            </p>
            <ul className="mt-4 space-y-2 text-sm text-white/90">
              {LGPD_RIGHTS.map((right) => (
                <li key={right} className="flex items-start gap-2.5">
                  <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-[#eab308]" />
                  <span>{right}</span>
                </li>
              ))}
            </ul>
          </article>

          <article className="rounded-xl bg-[#0f2927] p-6 shadow-xl sm:p-8">
            <h2 className="text-xl font-bold text-[#eab308]">
              Encarregado de Proteção de Dados (DPO)
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-white/85">
              Para exercer seus direitos previstos na LGPD, tirar dúvidas sobre privacidade ou
              reportar qualquer incidente de segurança, fale diretamente com nosso canal dedicado:
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-4">
              <span className="flex items-center gap-2 rounded-md bg-[#071615] px-4 py-2 text-sm font-semibold text-[#eab308]">
                <Mail size={16} />
                privacidade@mejorgames.com
              </span>
              <Link
                href="/suporte"
                className="rounded-md bg-[#eab308] px-5 py-2 text-sm font-extrabold text-[#071615] transition hover:brightness-110"
              >
                Abrir chamado no Suporte
              </Link>
            </div>
          </article>
        </div>
      </section>

      <Footer />
    </main>
  );
}
