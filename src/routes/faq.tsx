import { createFileRoute } from "@tanstack/react-router";
import { pageMeta } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumb } from "@/components/Breadcrumb";
import { FaqAccordion } from "@/components/FaqAccordion";
import { FULL_FAQ } from "@/content/faq";
import { WhatsAppButton } from "@/components/WhatsAppButton";

const TITLE = "FAQ GTV Player — Perguntas Frequentes e Código 98653";
const DESCRIPTION =
  "Tire suas dúvidas sobre o GTV Player: código 98653, dispositivos compatíveis, 4K H265, planos, teste grátis pelo WhatsApp e suporte técnico.";

export const Route = createFileRoute("/faq")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/faq" }),
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: FULL_FAQ.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      }),
    }],
  }),
  component: FaqPage,
});

function FaqPage() {
  return (
    <div className="pt-24">
      <div className="container-page py-14">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "FAQ" }]} />
      </div>
      <section className="container-page pb-20">
        <SectionHeading
          eyebrow="FAQ GTV Player"
          title={<>Perguntas <span className="gradient-text">frequentes</span></>}
          description="Respostas objetivas sobre o código 98653, dispositivos compatíveis, planos e estabilidade 4K no GTV Player."
        />
        <div className="mt-14">
          <FaqAccordion items={FULL_FAQ} />
        </div>
        <div className="mt-14 text-center">
          <WhatsAppButton keyword="Dúvidas GTV Player" label="Falar com o suporte GTV Player" variant="whatsapp" size="lg" />
        </div>
      </section>
    </div>
  );
}
