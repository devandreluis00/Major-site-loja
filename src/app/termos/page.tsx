import Link from "next/link";
import { FileText } from "lucide-react";
import { Header } from "@/app/components/layout/Header";
import { Footer } from "@/app/components/layout/Footer";

const SECTIONS = [
  {
    title: "1. Aceitação dos Termos",
    content:
      "Ao acessar, cadastrar-se ou realizar compras na MEJOR Games, você concorda integralmente com estes Termos de Uso e com nossa Política de Segurança e Privacidade. Caso não concorde com qualquer disposição, recomendamos não utilizar nossos serviços.",
  },
  {
    title: "2. Cadastro e Conta do Usuário",
    content:
      "Para efetuar compras, é necessário criar uma conta com informações verdadeiras, completas e atualizadas. Você é responsável por manter a confidencialidade da sua senha e por todas as atividades realizadas em sua conta.",
  },
  {
    title: "3. Produtos Digitais e Chaves de Ativação",
    content:
      "Todos os jogos, expansões, moedas virtuais e gift cards comercializados na MEJOR Games são produtos digitais entregues por meio de chaves ou códigos de ativação. Antes de concluir a compra, verifique os requisitos mínimos do sistema, a plataforma compatível (Steam, Epic, PlayStation, Xbox, Nintendo, entre outras) e eventuais restrições regionais informadas na página do produto.",
  },
  {
    title: "4. Pagamentos e Entrega",
    content:
      "Os pedidos são processados após a confirmação do pagamento pela instituição financeira. Em pagamentos via Pix ou Carteira MEJOR, a entrega costuma ser imediata; em boletos bancários, ocorre após a compensação em até 2 dias úteis.",
  },
  {
    title: "5. Política de Cancelamento e Reembolso",
    content:
      "Em conformidade com o Código de Defesa do Consumidor, você pode solicitar o cancelamento e reembolso integral em até 7 dias corridos após a compra, desde que a chave digital ainda não tenha sido revelada, resgatada ou ativada. Caso receba um código com defeito comprovado, nossa equipe realizará a substituição ou o reembolso após verificação.",
  },
  {
    title: "6. Propriedade Intelectual",
    content:
      "Todo o conteúdo do site — incluindo marca MEJOR, logotipo, layout, textos e elementos visuais — pertence à MEJOR Games ou a seus licenciadores. As marcas e imagens dos jogos pertencem às respectivas publicadoras e desenvolvedoras.",
  },
  {
    title: "7. Alterações nos Termos e Contato",
    content:
      "Podemos atualizar estes Termos de Uso periodicamente para refletir melhorias nos serviços ou exigências legais. A versão vigente estará sempre disponível nesta página. Em caso de dúvidas, entre em contato pela nossa Central de Suporte.",
  },
];

export default function TermosPage() {
  return (
    <main className="flex min-h-screen flex-col bg-[#071615] text-white">
      <Header />

      <section className="mx-auto w-full max-w-[960px] flex-1 px-4 py-12">
        <div className="mb-8 flex items-center gap-3">
          <FileText size={36} className="text-[#eab308]" />
          <div>
            <h1 className="text-3xl font-extrabold">Termos de Uso</h1>
            <p className="text-sm text-white/90">
              Última atualização: Janeiro de 2026 • MEJOR Games
            </p>
          </div>
        </div>

        <div className="space-y-5">
          {SECTIONS.map((section) => (
            <article key={section.title} className="rounded-xl bg-[#0f2927] p-6 shadow-xl">
              <h2 className="text-lg font-bold text-[#eab308]">{section.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-white/90">{section.content}</p>
            </article>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-white/10 bg-[#0f2927] p-6">
          <p className="text-sm text-white/85">
            Precisa de esclarecimentos sobre alguma cláusula?
          </p>
          <div className="flex gap-3">
            <Link
              href="/seguranca"
              className="rounded-md border border-white/25 px-4 py-2 text-sm font-bold text-white transition hover:border-[#eab308] hover:text-[#eab308]"
            >
              Segurança e Privacidade
            </Link>
            <Link
              href="/suporte"
              className="rounded-md bg-[#eab308] px-4 py-2 text-sm font-extrabold text-[#071615] transition hover:brightness-110"
            >
              Central de Suporte
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
