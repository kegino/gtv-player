import { Star, Tv, KeyRound, Zap, ShieldCheck } from "lucide-react";
import heroBg from "@/assets/hero-bg.webp";
import { WhatsAppButton } from "./WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";

const STAGE_SPECS = [
  { icon: KeyRound, label: "Código 98653", sub: "Instalação rápida" },
  { icon: Tv, label: "35.000+ Canais", sub: "4K, Full HD & H265" },
  { icon: ShieldCheck, label: "Smart TV & Google TV", sub: "TV Box, Fire Stick e Mobile" },
  { icon: Zap, label: "Ativação 5 min", sub: "Suporte guiado WhatsApp" },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#F5F7FA] nordic-grid-bg pt-12 pb-16 sm:pt-16 sm:pb-24">
      {/* Subtle Nordic Indigo & Sky Ambient Glow */}
      <div
        className="pointer-events-none absolute -top-24 left-1/2 -z-0 h-[420px] w-[780px] -translate-x-1/2 rounded-full bg-gradient-to-r from-[#4F46E5]/14 via-[#0EA5E9]/14 to-[#4F46E5]/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="container-page relative z-10">
        {/* Centered SaaS Hero Copy */}
        <div className="mx-auto max-w-4xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50/90 px-4 py-1.5 text-xs font-semibold text-[#4F46E5] shadow-xs">
            <span className="size-2 rounded-full bg-[#16A34A] animate-pulse" aria-hidden="true" />
            GTV Player • Código 98653 • 4K HDR &amp; H265
          </div>

          <h1 className="mt-6 font-display text-4xl font-bold leading-[1.06] tracking-tight text-[#0F172A] sm:text-5xl md:text-6xl">
            GTV Player: sua TV em <span className="gradient-text">4K sem travar</span> com ativação pelo código 98653
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#475569] sm:text-lg">
            Transforme sua Smart TV, Google TV, Android TV, TV Box, Fire Stick ou celular em uma central completa com{" "}
            <strong className="font-semibold text-[#0F172A]">35.000+ canais, filmes, séries e futebol ao vivo</strong>.
            Suporte guiado pelo WhatsApp e planos a partir de{" "}
            <strong className="font-semibold text-[#0F172A]">R$35/mês</strong>.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
            <WhatsAppButton
              keyword="Teste Grátis GTV Player código 98653"
              label="Fazer Teste Grátis"
              variant="whatsapp"
              size="lg"
              className="w-full sm:w-auto"
            />
            <WhatsAppButton
              href={CHECKOUT_URL}
              keyword="Assinatura GTV Player"
              label="Assinar Agora"
              variant="primary"
              size="lg"
              className="w-full sm:w-auto"
            />
          </div>

          {/* Social Proof */}
          <div className="mt-7 flex flex-col items-center justify-center gap-1.5 sm:flex-row sm:gap-3">
            <div className="flex items-center gap-1" aria-label="Avaliação 4,9 de 5 estrelas">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="size-4 fill-[#F59E0B] text-[#F59E0B]" aria-hidden="true" />
              ))}
              <span className="ml-1.5 text-sm font-bold text-[#0F172A]">4,9/5</span>
            </div>
            <span className="hidden text-slate-300 sm:inline" aria-hidden="true">
              •
            </span>
            <p className="text-sm text-[#475569]">
              Mais de <strong className="font-semibold text-[#0F172A]">6.700 instalações ativas</strong> no GTV Player
            </p>
          </div>
        </div>

        {/* Framed 16:9 TV Showcase Stage */}
        <div className="mx-auto mt-10 max-w-5xl sm:mt-12">
          <div className="rounded-3xl border border-[#DDE3EC] bg-white p-2 shadow-[0_28px_64px_-28px_rgba(30,27,75,0.28)] sm:p-3">
            <div className="relative overflow-hidden rounded-2xl bg-[#1E1B4B]">
              <img
                src={heroBg}
                alt="Interface cinematográfica do GTV Player rodando em Smart TV 4K com canais, filmes e esportes ao vivo"
                title="GTV Player — 35.000+ canais e VOD em 4K com código 98653"
                width={1920}
                height={1080}
                decoding="async"
                fetchPriority="high"
                className="h-[240px] w-full object-cover sm:h-[360px] md:h-[430px]"
              />
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1E1B4B]/90 via-[#1E1B4B]/20 to-transparent"
                aria-hidden="true"
              />

              {/* Floating Deep Indigo Overlay Bar */}
              <div className="relative z-10 border-t border-white/15 bg-[#1E1B4B]/95 px-4 py-4 text-white backdrop-blur-md sm:absolute sm:inset-x-4 sm:bottom-4 sm:rounded-2xl sm:border sm:px-6 sm:py-4">
                <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                  {STAGE_SPECS.map(({ icon: Icon, label, sub }) => (
                    <div key={label} className="flex items-center gap-3">
                      <div className="grid size-9 shrink-0 place-items-center rounded-xl bg-[#4F46E5]/35 text-[#38BDF8] ring-1 ring-white/15">
                        <Icon className="size-4" aria-hidden="true" />
                      </div>
                      <div className="min-w-0 text-left">
                        <p className="truncate font-display text-sm font-bold text-white">{label}</p>
                        <p className="truncate text-xs text-slate-300">{sub}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
