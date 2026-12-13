import { createFileRoute } from "@tanstack/react-router";
import {
  Zap,
  ShieldCheck,
  Tv,
  Film,
  Trophy,
  Headphones,
  Wifi,
  MonitorPlay,
  Globe,
  Sparkles,
} from "lucide-react";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";

const TITLE = "Benefícios do GTV Player — 35.000+ Canais 4K H265 Sem Travar";
const DESCRIPTION =
  "Descubra todos os benefícios do GTV Player: ativação código 98653, 35.000+ canais em 4K/Full HD, filmes e séries VOD, esportes ao vivo, M3U/HLS/MPEGTS e suporte no WhatsApp.";

const BENEFITS = [
  {
    icon: Zap,
    t: "Servidores H265 sem travamentos",
    d: "Transmissão otimizada com codec HEVC e rotas CDN no Brasil para assistir em 4K e Full HD com estabilidade constante.",
  },
  {
    icon: Tv,
    t: "Mais de 35.000 canais ao vivo",
    d: "Grade nacional e internacional com guia EPG atualizado, notícias, filmes, documentários, variedades e infantis.",
  },
  {
    icon: Film,
    t: "Catálogo VOD de filmes e séries",
    d: "Acervo atualizado toda semana com lançamentos, clássicos, desenhos e opções dubladas e legendadas.",
  },
  {
    icon: Trophy,
    t: "Futebol e esportes ao vivo",
    d: "Brasileirão, Libertadores, Champions League, UFC, NBA, F1 e eventos pay-per-view incluídos em todos os planos.",
  },
  {
    icon: MonitorPlay,
    t: "Multiplataforma completo",
    d: "Compatível com Smart TV Samsung e LG, Google TV, Android TV, TV Box, Fire TV Stick, Android, iPhone, PC e MAG.",
  },
  {
    icon: Globe,
    t: "M3U, MAG, HLS, MPEGTS e RTMP",
    d: "Suporte amplo aos principais protocolos de streaming para entregar máxima velocidade de carregamento em qualquer rede.",
  },
  {
    icon: Wifi,
    t: "Pronto para horários de pico",
    d: "Infraestrutura preparada para clássicos de futebol e grandes estreias sem queda de resolução nem buffering.",
  },
  {
    icon: ShieldCheck,
    t: "Ativação segura código 98653",
    d: "Assinatura via Pix, cartão ou boleto por gateway protegido e liberação orientada passo a passo no WhatsApp.",
  },
  {
    icon: Headphones,
    t: "Suporte humano todos os dias",
    d: "Atendimento ágil com especialistas reais para configurar o GTV Player, ajustar DNS/rede e renovar sua conta.",
  },
];

export const Route = createFileRoute("/beneficios")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/beneficios" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Benefícios", item: `${SITE_URL}/beneficios` },
          ],
        }),
      },
    ],
  }),
  component: BeneficiosPage,
});

function BeneficiosPage() {
  return (
    <div className="bg-[#F5F7FA]">
      <div className="container-page pt-8 pb-6">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Benefícios" }]} />
      </div>

      <section className="container-page pb-20">
        <SectionHeading
          eyebrow="Benefícios GTV Player"
          title={
            <>
              Por que milhares de telas usam o <span className="gradient-text">GTV Player</span>
            </>
          }
          description="Combinação de estabilidade H265, código de instalação 98653, catálogo atualizado e suporte humano diário."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {BENEFITS.map(({ icon: Icon, t, d }, idx) => (
            <article
              key={t}
              className="rounded-2xl border border-[#DDE3EC] bg-white p-6 shadow-[0_8px_24px_-16px_rgba(15,23,42,0.12)] transition-all duration-300 hover:-translate-y-1 hover:border-[#4F46E5]/45"
            >
              <div
                className={
                  idx % 2 === 0
                    ? "grid size-12 place-items-center rounded-full bg-indigo-50 text-[#4F46E5]"
                    : "grid size-12 place-items-center rounded-full bg-sky-50 text-[#0EA5E9]"
                }
              >
                <Icon className="size-5" aria-hidden="true" />
              </div>
              <h2 className="mt-4 font-display text-lg font-bold text-[#0F172A]">{t}</h2>
              <p className="mt-2 text-sm leading-relaxed text-[#475569]">{d}</p>
            </article>
          ))}
        </div>

        <div className="mt-14 overflow-hidden rounded-3xl bg-[#1E1B4B] px-6 py-12 text-center text-white shadow-lg sm:px-12">
          <Sparkles className="mx-auto size-8 text-[#38BDF8]" aria-hidden="true" />
          <h2 className="mt-4 font-display text-3xl font-bold text-white">
            Comprove a qualidade do GTV Player na sua tela
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-indigo-100">
            Solicite um teste grátis sem compromisso e valide o catálogo de 35.000+ canais e VOD em 4K antes de assinar.
          </p>
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <WhatsAppButton
              keyword="Teste Grátis Benefícios GTV Player"
              label="Solicitar Teste Grátis"
              variant="whatsapp"
              size="lg"
            />
            <WhatsAppButton
              href={CHECKOUT_URL}
              keyword="Assinatura GTV Player"
              label="Assinar Agora"
              variant="sky"
              size="lg"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
