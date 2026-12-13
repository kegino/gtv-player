import { createFileRoute } from "@tanstack/react-router";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { PlanCard, PLANS } from "@/components/PlanCard";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";

const TITLE = "Planos GTV Player — Preços a partir de R$35 com 35.000+ Canais";
const DESCRIPTION =
  "Confira os planos oficiais do GTV Player: Mensal R$35, Trimestral R$90, Semestral R$170 e Anual R$280. 35.000+ canais 4K H265, filmes, séries, esportes e código 98653.";

export const Route = createFileRoute("/planos")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/planos" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "OfferCatalog",
          name: "Planos GTV Player",
          url: `${SITE_URL}/planos`,
          itemListElement: PLANS.map((p, i) => ({
            "@type": "Offer",
            position: i + 1,
            name: `GTV Player ${p.name}`,
            price: p.price.replace(/[^\d]/g, ""),
            priceCurrency: "BRL",
            availability: "https://schema.org/InStock",
            url: `${SITE_URL}/planos`,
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
            { "@type": "ListItem", position: 2, name: "Planos", item: `${SITE_URL}/planos` },
          ],
        }),
      },
    ],
  }),
  component: PlanosPage,
});

function PlanosPage() {
  return (
    <div className="bg-[#F5F7FA]">
      <div className="container-page pt-8 pb-6">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Planos" }]} />
      </div>

      <section className="container-page pb-20">
        <SectionHeading
          eyebrow="Planos GTV Player"
          title={
            <>
              Escolha seu plano e <span className="gradient-text">ative em minutos</span>
            </>
          }
          description="Todos os planos liberam o catálogo completo de 35.000+ canais, filmes, séries, futebol 4K H265 e suporte guiado para o código 98653."
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PLANS.map((p) => (
            <PlanCard key={p.id} plan={p} />
          ))}
        </div>

        <div className="mt-14 rounded-3xl border border-[#DDE3EC] bg-white p-8 text-center shadow-sm sm:p-12">
          <h2 className="font-display text-2xl font-bold text-[#0F172A] sm:text-3xl">
            Quer ajuda para escolher ou testar antes de assinar?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-[#475569]">
            Fale com nosso atendimento humano no WhatsApp, receba seu teste grátis do GTV Player e confirme a estabilidade na sua TV antes de contratar.
          </p>
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
            <WhatsAppButton
              keyword="Teste Grátis Planos GTV Player"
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
        </div>
      </section>
    </div>
  );
}
