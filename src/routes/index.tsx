import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Zap,
  Tv,
  Film,
  Trophy,
  KeyRound,
  Headphones,
  ArrowRight,
  Download,
  MessageSquareCheck,
  PlayCircle,
  Sparkles,
} from "lucide-react";
import { canonicalUrl, pageMeta, SITE_URL } from "@/lib/seo";
import { Hero } from "@/components/Hero";
import { SectionHeading } from "@/components/SectionHeading";
import { PlanCard, PLANS } from "@/components/PlanCard";
import { FaqAccordion } from "@/components/FaqAccordion";
import { HOME_FAQ } from "@/content/faq";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";
import { POSTS } from "@/content/posts";
import heroBg from "@/assets/hero-bg.webp";

const TITLE = "GTV Player — Código 98653, 35.000+ Canais 4K e Ativação Rápida";
const DESCRIPTION =
  "Ative o GTV Player com o código 98653 e assista 35.000+ canais, filmes, séries e futebol em 4K H265 sem travamentos. Smart TV, Google TV, TV Box e celular. Teste grátis no WhatsApp.";

const FEATURES = [
  {
    icon: KeyRound,
    tone: "indigo" as const,
    title: "Ativação rápida código 98653",
    desc: "Baixe o GTV Player e conclua a liberação guiada pelo WhatsApp em até 5 minutos, sem menus complexos.",
  },
  {
    icon: Tv,
    tone: "sky" as const,
    title: "35.000+ canais em 4K e Full HD",
    desc: "Grade nacional e internacional atualizada diariamente, com guia EPG e opções em 4K, Full HD, HD e SD.",
  },
  {
    icon: Zap,
    tone: "indigo" as const,
    title: "Streaming H265 sem travamentos",
    desc: "Compressão HEVC e servidores com CDN otimizada no Brasil para assistir horários de pico com fluidez.",
  },
  {
    icon: Film,
    tone: "sky" as const,
    title: "Catálogo completo de Filmes e Séries",
    desc: "Lançamentos semanais, clássicos, desenhos infantis e acervo dublado e legendado sob demanda (VOD).",
  },
  {
    icon: Trophy,
    tone: "indigo" as const,
    title: "Futebol ao vivo e Pay-Per-View",
    desc: "Brasileirão, Libertadores, Champions League, UFC, Fórmula 1 e ligas internacionais sem custo adicional.",
  },
  {
    icon: Headphones,
    tone: "sky" as const,
    title: "Suporte humano no WhatsApp",
    desc: "Atendimento diário para instalar em Smart TV, Google TV, Android TV, TV Box, Fire Stick e smartphone.",
  },
];

const SETUP_STEPS = [
  {
    n: "01",
    icon: Download,
    title: "Baixe o GTV Player",
    desc: "Instale o GTV Player na sua Smart TV, Google TV, Android TV, TV Box, Fire TV Stick ou celular.",
  },
  {
    n: "02",
    icon: MessageSquareCheck,
    title: "Use o código 98653 e peça seu acesso no WhatsApp",
    desc: "Abra o aplicativo com o código 98653 e solicite seu teste grátis ou assinatura guiada com nosso time.",
  },
  {
    n: "03",
    icon: PlayCircle,
    title: "Assista 35.000+ canais e VOD em 4K",
    desc: "Em poucos minutos sua grade completa carrega com EPG, esportes ao vivo, filmes e séries em 4K H265.",
  },
];

export const Route = createFileRoute("/")({
  head: () => ({
    ...pageMeta({
      title: TITLE,
      description: DESCRIPTION,
      path: "/",
      image: "/og-image.webp",
    }),
    links: [
      { rel: "canonical", href: canonicalUrl("/") },
      { rel: "preload", as: "image", href: heroBg, fetchpriority: "high" } as any,
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Product",
          name: "GTV Player — Assinatura IPTV 4K Código 98653",
          category: "Aplicativo e Streaming IPTV",
          brand: { "@type": "Brand", name: "GTV Player" },
          description: DESCRIPTION,
          image: `${SITE_URL}/og-image.webp`,
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: "4.9",
            bestRating: "5",
            reviewCount: "6740",
          },
          offers: {
            "@type": "AggregateOffer",
            priceCurrency: "BRL",
            lowPrice: "35",
            highPrice: "280",
            offerCount: PLANS.length,
            url: `${SITE_URL}/planos`,
            availability: "https://schema.org/InStock",
            offers: PLANS.map((p) => ({
              "@type": "Offer",
              name: `GTV Player ${p.name}`,
              price: p.price.replace(/[^\d]/g, ""),
              priceCurrency: "BRL",
              url: `${SITE_URL}/planos`,
              availability: "https://schema.org/InStock",
            })),
          },
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: HOME_FAQ.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Guias e tutoriais oficiais do GTV Player",
          itemListElement: POSTS.map((p, i) => ({
            "@type": "ListItem",
            position: i + 1,
            url: `${SITE_URL}/blog/${p.slug}`,
            name: p.title,
          })),
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <Hero />

      {/* 3x2 Crisp White Feature Cards */}
      <section className="py-18 sm:py-24">
        <div className="container-page">
          <SectionHeading
            eyebrow="Recursos do GTV Player"
            title={
              <>
                Desempenho de cinema com <span className="gradient-text">interface limpa e estável</span>
              </>
            }
            description="Projetado para entregar troca rápida de canais, decodificação H265 e suporte completo em todos os seus aparelhos."
          />

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map(({ icon: Icon, tone, title, desc }) => (
              <article
                key={title}
                className="group rounded-2xl border border-[#DDE3EC] bg-white p-6 shadow-[0_8px_24px_-16px_rgba(15,23,42,0.12)] transition-all duration-300 hover:-translate-y-1 hover:border-[#4F46E5]/45 hover:shadow-[0_18px_36px_-18px_rgba(79,70,229,0.22)]"
              >
                <div
                  className={
                    tone === "indigo"
                      ? "grid size-12 place-items-center rounded-full bg-indigo-50 text-[#4F46E5] ring-1 ring-indigo-100"
                      : "grid size-12 place-items-center rounded-full bg-sky-50 text-[#0EA5E9] ring-1 ring-sky-100"
                  }
                >
                  <Icon className="size-5" aria-hidden="true" />
                </div>
                <h3 className="mt-5 font-display text-lg font-bold text-[#0F172A]">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#475569]">{desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Plans Section on #EEF2F9 Band */}
      <section id="planos" className="border-y border-[#DDE3EC] bg-[#EEF2F9] py-18 sm:py-24">
        <div className="container-page">
          <SectionHeading
            eyebrow="Planos GTV Player"
            title="Planos transparentes com catálogo 100% liberado"
            description="Todos os planos incluem mais de 35.000 canais, filmes, séries, futebol e código 98653 — escolha apenas o período ideal."
          />

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PLANS.map((p) => (
              <PlanCard key={p.id} plan={p} />
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              to="/planos"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#4F46E5] hover:underline"
            >
              Comparar detalhes dos planos GTV Player
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* 3-Step Horizontal Setup Strip */}
      <section className="py-18 sm:py-24">
        <div className="container-page">
          <SectionHeading
            eyebrow="Ativação Guiada"
            title="Configure o GTV Player em 3 passos simples"
            description="Da instalação ao primeiro canal em 4K em poucos minutos, com suporte humano pelo WhatsApp."
          />

          <div className="relative mt-12 rounded-3xl border border-[#DDE3EC] bg-white p-6 shadow-[0_12px_32px_-20px_rgba(15,23,42,0.14)] sm:p-10">
            <div
              className="pointer-events-none absolute top-[4.5rem] right-24 left-24 hidden h-0.5 bg-gradient-to-r from-[#4F46E5]/30 via-[#0EA5E9]/45 to-[#4F46E5]/30 md:block"
              aria-hidden="true"
            />
            <ol className="relative grid gap-8 md:grid-cols-3">
              {SETUP_STEPS.map(({ n, icon: Icon, title, desc }) => (
                <li key={n} className="flex flex-col items-start md:items-center md:text-center">
                  <div className="flex items-center gap-3 md:flex-col">
                    <div className="relative z-10 grid size-14 place-items-center rounded-2xl bg-[#4F46E5] text-white shadow-[0_10px_24px_-8px_rgba(79,70,229,0.55)]">
                      <Icon className="size-6" aria-hidden="true" />
                    </div>
                    <span className="inline-flex rounded-full bg-indigo-50 px-3 py-0.5 font-display text-xs font-bold text-[#4F46E5]">
                      Passo {n}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-[#0F172A]">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#475569]">{desc}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Deep Indigo-to-Sky CTA Banner */}
      <section className="py-6 sm:py-10">
        <div className="container-page">
          <div className="relative overflow-hidden rounded-3xl bg-[#1E1B4B] px-6 py-12 text-center text-white shadow-[0_28px_60px_-24px_rgba(30,27,75,0.6)] sm:px-14 sm:py-16">
            <div
              className="pointer-events-none absolute -top-24 -right-24 size-80 rounded-full bg-[#0EA5E9]/30 blur-3xl"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-24 -left-24 size-80 rounded-full bg-[#4F46E5]/40 blur-3xl"
              aria-hidden="true"
            />

            <div className="relative z-10 mx-auto max-w-2xl">
              <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-semibold text-[#38BDF8]">
                <Sparkles className="size-3.5" aria-hidden="true" />
                Código 98653 • Teste liberado sem cartão
              </div>
              <h2 className="mt-5 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
                Experimente o GTV Player grátis na sua TV agora mesmo
              </h2>
              <p className="mt-4 text-base leading-relaxed text-indigo-100 sm:text-lg">
                Teste canais ao vivo, esportes, EPG e filmes em 4K H265 na sua internet antes de escolher seu plano.
              </p>
              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row sm:gap-4">
                <WhatsAppButton
                  keyword="Teste Grátis GTV Player código 98653"
                  label="Fazer Teste Grátis"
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
          </div>
        </div>
      </section>

      {/* High-Contrast Light FAQ Accordion */}
      <section className="py-18 sm:py-24">
        <div className="container-page">
          <SectionHeading
            eyebrow="Dúvidas Frequentes"
            title="Tudo sobre o GTV Player e o código 98653"
            description="Respostas diretas sobre instalação, dispositivos compatíveis, teste grátis e planos."
          />

          <div className="mt-12">
            <FaqAccordion items={HOME_FAQ} />
            <p className="mt-8 text-center text-sm text-[#475569]">
              Ainda tem dúvidas?{" "}
              <Link to="/faq" className="font-semibold text-[#4F46E5] hover:underline">
                Veja o FAQ completo
              </Link>{" "}
              ou{" "}
              <Link to="/contato" className="font-semibold text-[#4F46E5] hover:underline">
                fale no WhatsApp
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
