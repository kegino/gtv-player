import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2, KeyRound } from "lucide-react";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumb } from "@/components/Breadcrumb";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";

const TITLE = "Teste Grátis GTV Player — Código 98653 Liberado pelo WhatsApp";
const DESCRIPTION =
  "Solicite seu teste grátis do GTV Player pelo WhatsApp sem cartão de crédito. Experimente 35.000+ canais, filmes, séries e futebol em 4K H265 na sua TV ou celular.";

const INCLUDES = [
  "Liberação guiada em até 5 minutos pelo WhatsApp",
  "Acesso a mais de 35.000 canais ao vivo em 4K, Full HD, HD e SD",
  "Catálogo completo de filmes e séries dublados e legendados",
  "Futebol ao vivo, esportes, desenhos kids e categoria Adulto (+18)",
  "Suporte para Smart TV, Google TV, Android TV, TV Box, Fire Stick e celular",
  "Ativação descomplicada com código 98653 e protocolos M3U/HLS/MPEGTS",
];

export const Route = createFileRoute("/teste")({
  head: () => ({
    ...pageMeta({ title: TITLE, description: DESCRIPTION, path: "/teste" }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
            { "@type": "ListItem", position: 2, name: "Teste Grátis", item: `${SITE_URL}/teste` },
          ],
        }),
      },
    ],
  }),
  component: TestePage,
});

function TestePage() {
  return (
    <div className="bg-[#F5F7FA]">
      <div className="container-page pt-8 pb-6">
        <Breadcrumb items={[{ label: "Início", to: "/" }, { label: "Teste Grátis" }]} />
      </div>

      <section className="container-page pb-20">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeading
              eyebrow="Teste Grátis GTV Player"
              title={
                <>
                  Experimente o GTV Player <span className="gradient-text">antes de assinar</span>
                </>
              }
              description="Valide a fluidez do codec H265, o guia EPG e a qualidade 4K diretamente na sua internet — sem cartão e sem compromisso."
              center={false}
            />

            <ul className="mt-8 space-y-3.5">
              {INCLUDES.map((i) => (
                <li key={i} className="flex items-start gap-3 text-[#475569]">
                  <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-[#4F46E5]" aria-hidden="true" />
                  <span>{i}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <WhatsAppButton
                keyword="Teste Grátis GTV Player código 98653"
                label="Solicitar Teste Grátis"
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

          <aside className="relative overflow-hidden rounded-3xl bg-[#1E1B4B] p-8 text-white shadow-[0_24px_56px_-22px_rgba(30,27,75,0.55)] sm:p-10">
            <div
              className="pointer-events-none absolute -top-20 -right-20 size-60 rounded-full bg-[#0EA5E9]/25 blur-3xl"
              aria-hidden="true"
            />
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-[#38BDF8]">
                <KeyRound className="size-3.5" aria-hidden="true" />
                Código 98653
              </div>
              <h2 className="mt-4 font-display text-2xl font-bold text-white sm:text-3xl">
                Como liberar seu teste em 3 passos
              </h2>
              <ol className="mt-6 space-y-4 text-sm leading-relaxed text-indigo-100">
                <li className="flex gap-3">
                  <span className="grid size-6 shrink-0 place-items-center rounded-full bg-[#0EA5E9] text-xs font-bold text-white">
                    1
                  </span>
                  <span>
                    Clique em <strong className="text-white">Solicitar Teste Grátis</strong> para abrir o WhatsApp com atendimento imediato.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="grid size-6 shrink-0 place-items-center rounded-full bg-[#0EA5E9] text-xs font-bold text-white">
                    2
                  </span>
                  <span>
                    Informe se vai assistir em Smart TV, Google TV, Android TV, TV Box, Fire Stick ou celular e use o código <strong className="text-white">98653</strong>.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="grid size-6 shrink-0 place-items-center rounded-full bg-[#0EA5E9] text-xs font-bold text-white">
                    3
                  </span>
                  <span>
                    Insira os dados recebidos no GTV Player e explore 35.000+ canais, filmes, séries e esportes em 4K na hora.
                  </span>
                </li>
              </ol>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
