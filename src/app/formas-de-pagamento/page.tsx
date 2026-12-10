import Link from "next/link";
import { Barcode, CreditCard, Lock, QrCode, ShieldCheck, Wallet } from "lucide-react";
import { Header } from "@/app/components/layout/Header";
import { Footer } from "@/app/components/layout/Footer";

const METHODS = [
  {
    icon: QrCode,
    title: "Pix",
    badge: "Aprovação instantânea",
    description:
      "Pague em segundos usando o QR Code ou Pix Copia e Cola pelo aplicativo do seu banco. Disponível 24 horas por dia, inclusive fins de semana e feriados.",
    details: [
      "Confirmação automática em poucos segundos",
      "Liberação imediata da chave digital",
      "Sem taxas adicionais",
    ],
  },
  {
    icon: CreditCard,
    title: "Cartão de Crédito",
    badge: "Até 12x",
    description:
      "Aceitamos as principais bandeiras (Visa, Mastercard, Elo, Amex e Hipercard) com processamento criptografado e aprovação rápida.",
    details: [
      "Parcelamento em até 12x no cartão",
      "Análise antifraude automatizada",
      "Compra protegida com criptografia TLS",
    ],
  },
  {
    icon: Barcode,
    title: "Boleto Bancário",
    badge: "1 a 2 dias úteis",
    description:
      "Ideal para quem prefere pagar à vista sem utilizar cartão. O boleto pode ser quitado em qualquer banco, lotérica ou internet banking.",
    details: [
      "Compensação bancária em 1 a 2 dias úteis",
      "Vencimento em até 3 dias corridos",
      "Chave liberada assim que o pagamento compensar",
    ],
  },
  {
    icon: Wallet,
    title: "Carteira MEJOR",
    badge: "Checkout em 1 clique",
    description:
      "Use o saldo acumulado na sua conta MEJOR proveniente de créditos promocionais, gift cards ou estornos para finalizar pedidos instantaneamente.",
    details: [
      "Sem expiração de saldo em conta",
      "Pode ser combinado com outros meios de pagamento",
      "Aprovação imediata sem intermediários",
    ],
  },
];

export default function FormasDePagamentoPage() {
  return (
    <main className="flex min-h-screen flex-col bg-[#071615] text-white">
      <Header />

      <section className="mx-auto w-full max-w-[1040px] flex-1 px-4 py-12">
        <div className="mb-10 flex items-center gap-3">
          <CreditCard size={36} className="text-[#eab308]" />
          <div>
            <h1 className="text-3xl font-extrabold">Formas de Pagamento</h1>
            <p className="text-sm text-white/90">
              Escolha a opção mais prática e segura para garantir seus jogos digitais.
            </p>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {METHODS.map((method) => {
            const Icon = method.icon;
            return (
              <article
                key={method.title}
                className="flex flex-col rounded-xl bg-[#0f2927] p-6 shadow-xl"
              >
                <div className="mb-3 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <span className="grid size-10 place-items-center rounded-lg bg-[#071615] text-[#eab308]">
                      <Icon size={20} />
                    </span>
                    <h2 className="text-xl font-bold">{method.title}</h2>
                  </div>
                  <span className="rounded-full bg-[#eab308]/15 px-3 py-1 text-xs font-bold text-[#eab308]">
                    {method.badge}
                  </span>
                </div>

                <p className="text-sm leading-relaxed text-white/85">{method.description}</p>

                <ul className="mt-4 space-y-2 border-t border-white/10 pt-4 text-xs text-white/80">
                  {method.details.map((detail) => (
                    <li key={detail} className="flex items-center gap-2">
                      <span className="size-1.5 rounded-full bg-[#eab308]" />
                      {detail}
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>

        <div className="mt-8 rounded-xl bg-[#0f2927] p-6 shadow-xl sm:p-8">
          <div className="flex items-start gap-3">
            <ShieldCheck size={24} className="mt-0.5 shrink-0 text-[#eab308]" />
            <div>
              <h2 className="text-lg font-bold text-[#eab308]">Segurança nas Transações</h2>
              <p className="mt-2 text-sm leading-relaxed text-white/85">
                Todos os pagamentos são processados em ambiente criptografado com certificado SSL/TLS
                e padrões PCI-DSS. A MEJOR Games não armazena o código de segurança (CVV) do seu
                cartão.
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <Link
                  href="/seguranca"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#eab308] hover:underline"
                >
                  <Lock size={15} />
                  Saiba mais sobre Segurança e Privacidade
                </Link>
                <span className="text-white/30">•</span>
                <Link
                  href="/suporte"
                  className="text-sm font-bold text-white/90 hover:text-[#eab308] hover:underline"
                >
                  Dúvidas sobre um pagamento? Fale com o suporte
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
