import { createFileRoute } from "@tanstack/react-router";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";

const TITLE = "Como Funciona o GTV Player — Instalação e Código 98653";
const DESCRIPTION =
  "Veja o passo a passo de como instalar e ativar o GTV Player usando o código 98653 em Smart TV, Google TV, Android TV, TV Box, Fire Stick e celular.";

const STEPS = [
  {
    n: "01",
    t: "Instale o aplicativo GTV Player",
    d: "Baixe o GTV Player na loja da sua Smart TV, Google TV, Android TV, celular ou via Downloader no Fire Stick e TV Box.",
  },
  {
    n: "02",
    t: "Utilize o código 98653",
    d: "Com o código 98653 você localiza e prepara a instalação rapidamente, evitando erros de digitação no controle remoto.",
  },
  {
    n: "03",
    t: "Peça seu teste grátis ou escolha o plano",
    d: "Chame nossa equipe no WhatsApp para liberar o teste gratuito ou escolha entre os planos Mensal, Trimestral, Semestral e Anual.",
  },
  {
    n: "04",
    t: "Receba os dados de acesso prontos",
    d: "Enviamos usuário, senha, lista M3U e instruções exatas para o modelo do seu aparelho (Tizen, webOS, Google TV, TV Box ou iOS).",
  },
  {
    n: "05",
    t: "Carregue a grade 4K com EPG",
    d: "Em poucos segundos os 35.000+ canais, filmes, séries e esportes aparecem organizados com guia de programação e codec H265.",
  },
  {
    n: "06",
    t: "Conte com suporte humano diário",
    d: "Precisa trocar de aparelho, ajustar Wi-Fi/DNS ou renovar? Nosso atendimento no WhatsApp acompanha você todos os dias.",
  },
];

export const Route = createFileRoute("/como-funciona")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/como-funciona" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "HowTo",
          name: "Como instalar e ativar o GTV Player com o código 98653",
          step: STEPS.map((s, i) => ({
            "@type": "HowToStep",
            position: i + 1,
            name: s.t,
            text: s.d,
          })),
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Como Funciona", item: `${SITE_URL}/como-funciona` },
          ],
        }),
      },
    ],
  }),
  component: ComoFunciona,
});

function ComoFunciona() {
  return (
    <div className="bg-[#F5F7FA]">
      <div className="container-page pt-8 pb-6">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Como Funciona" }]} />
      </div>

      <section className="container-page pb-20">
        <SectionHeading
          eyebrow="Passo a Passo Oficial"
          title={
            <>
              Como ativar o GTV Player com <span className="gradient-text">código 98653</span>
            </>
          }
          description="Processo guiado do começo ao fim para liberar sua tela em cerca de 5 minutos, sem precisar de técnico."
        />

        <ol className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {STEPS.map((s) => (
            <li
              key={s.n}
              className="rounded-2xl border border-[#DDE3EC] bg-white p-7 shadow-[0_8px_24px_-16px_rgba(15,23,42,0.12)]"
            >
              <span className="inline-flex size-11 items-center justify-center rounded-xl bg-indigo-50 font-display text-lg font-bold text-[#4F46E5]">
                {s.n}
              </span>
              <h2 className="mt-4 font-display text-xl font-bold text-[#0F172A]">{s.t}</h2>
              <p className="mt-2 text-sm leading-relaxed text-[#475569]">{s.d}</p>
            </li>
          ))}
        </ol>

        <div className="mt-12 flex flex-col justify-center gap-3 sm:flex-row">
          <WhatsAppButton
            keyword="Ativação GTV Player código 98653"
            label="Fazer Teste Grátis"
            variant="whatsapp"
            size="lg"
          />
          <WhatsAppButton
            href={CHECKOUT_URL}
            keyword="Assinatura GTV Player"
            label="Assinar Agora"
            variant="primary"
            size="lg"
          />
        </div>
      </section>
    </div>
  );
}
