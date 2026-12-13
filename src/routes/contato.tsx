import { createFileRoute } from "@tanstack/react-router";
import { MessageCircle, Clock, Shield } from "lucide-react";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { WHATSAPP_DISPLAY, WHATSAPP_PHONE } from "@/lib/whatsapp";

const TITLE = "Contato GTV Player — Suporte e Ativação Código 98653";
const DESCRIPTION =
  "Fale com o suporte oficial do GTV Player pelo WhatsApp todos os dias para teste grátis, assinatura, renovação e ajuda na instalação com o código 98653.";

export const Route = createFileRoute("/contato")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/contato" }),
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "ContactPage",
        url: `${SITE_URL}/contato`,
        mainEntity: {
          "@type": "Organization",
          name: "GTV Player",
          contactPoint: {
            "@type": "ContactPoint",
            telephone: `+${WHATSAPP_PHONE}`,
            contactType: "customer support",
            availableLanguage: ["Portuguese"],
            areaServed: "BR",
          },
        },
      }),
    }],
  }),
  component: ContatoPage,
});

function ContatoPage() {
  return (
    <div className="pt-24">
      <div className="container-page py-14">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Contato" }]} />
      </div>
      <section className="container-page pb-20">
        <SectionHeading
          eyebrow="Contato GTV Player"
          title={<>Fale com o suporte <span className="gradient-text">GTV Player</span></>}
          description="Atendimento humano pelo WhatsApp todos os dias para ativar o código 98653, liberar seu teste ou renovar seu plano."
        />

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {[
            { icon: MessageCircle, t: "Assinatura e Teste", d: "Quer testar o GTV Player em 4K antes de assinar? Liberamos em minutos.", k: "Assinatura GTV Player" },
            { icon: Clock, t: "Renovação Rápida", d: "Renove seu acesso mantendo favoritos, categorias e histórico do app.", k: "Renovação GTV Player" },
            { icon: Shield, t: "Suporte Técnico", d: "Ajuda na instalação do código 98653 em Google TV, Smart TV, TV Box ou celular.", k: "Suporte GTV Player" },
          ].map(({ icon: Icon, t, d, k }) => (
            <article key={t} className="glass-card rounded-2xl p-7 flex flex-col">
              <div className="grid size-11 place-items-center rounded-xl bg-primary/15 text-primary">
                <Icon className="size-5" aria-hidden="true" />
              </div>
              <h2 className="mt-4 font-display text-lg font-semibold">{t}</h2>
              <p className="mt-2 text-sm text-muted-foreground flex-1">{d}</p>
              <div className="mt-5"><WhatsAppButton keyword={k} label="Abrir WhatsApp" variant="whatsapp" size="sm" /></div>
            </article>
          ))}
        </div>

        <div className="mt-14 glass-card rounded-2xl p-10 text-center">
          <p className="text-sm text-muted-foreground">Atendimento humano · Todos os dias</p>
          <p className="mt-2 font-display text-2xl font-bold">WhatsApp: {WHATSAPP_DISPLAY}</p>
        </div>
      </section>
    </div>
  );
}
