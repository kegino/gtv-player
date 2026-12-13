import { Check, Star } from "lucide-react";
import { WhatsAppButton } from "./WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";

export interface Plan {
  id: string;
  name: string;
  price: string;
  period: string;
  savings?: string;
  keyword: string;
  featured?: boolean;
  badge?: string;
}

export const PLAN_FEATURES = [
  "35.000+ Canais ao vivo",
  "Filmes e Séries atualizados",
  "Qualidade 4K, Full HD, HD e SD",
  "Futebol e Esportes ao vivo",
  "Desenhos e programação Kids",
  "Categoria Adulto (+18) com PIN",
  "Conteúdos Legendados e Dublados",
  "Sem Travamentos com codec H265",
  "Compatível M3U, MAG, HLS, MPEGTS, RTMP",
  "Ativação código 98653 + Suporte WhatsApp",
];

export const PLANS: Plan[] = [
  {
    id: "mensal",
    name: "Mensal",
    price: "R$35",
    period: "1 mês de acesso completo",
    keyword: "Plano Mensal GTV Player",
  },
  {
    id: "trimestral",
    name: "Trimestral",
    price: "R$90",
    period: "3 meses de acesso (R$30/mês)",
    savings: "Economize R$15",
    keyword: "Plano Trimestral GTV Player",
  },
  {
    id: "semestral",
    name: "Semestral",
    price: "R$170",
    period: "6 meses de acesso (R$28,33/mês)",
    savings: "Economize R$40",
    keyword: "Plano Semestral GTV Player",
  },
  {
    id: "anual",
    name: "Anual",
    price: "R$280",
    period: "12 meses de acesso (R$23,33/mês)",
    savings: "Economize R$140",
    keyword: "Plano Anual GTV Player",
    featured: true,
    badge: "Melhor custo-benefício",
  },
];

export function PlanCard({ plan }: { plan: Plan }) {
  const isFeatured = Boolean(plan.featured);

  return (
    <article
      className={cn(
        "relative flex flex-col rounded-2xl p-6 sm:p-7 border transition-all duration-300 hover:-translate-y-1",
        isFeatured
          ? "bg-[#1E1B4B] text-white border-[#4F46E5] shadow-[0_24px_54px_-20px_rgba(30,27,75,0.65)]"
          : "bg-white text-[#0F172A] border-[#DDE3EC] shadow-[0_10px_28px_-18px_rgba(15,23,42,0.14)] hover:border-[#4F46E5]/45 hover:shadow-[0_18px_36px_-18px_rgba(79,70,229,0.22)]",
      )}
    >
      {plan.badge && (
        <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 inline-flex items-center gap-1 whitespace-nowrap rounded-full bg-[#0EA5E9] px-3.5 py-1 text-xs font-bold text-white shadow-md">
          <Star className="size-3.5 fill-current" aria-hidden="true" />
          {plan.badge}
        </span>
      )}

      <header className="text-center">
        <div className="flex items-center justify-center gap-2">
          <h3
            className={cn(
              "font-display text-xl font-bold",
              isFeatured ? "text-white" : "text-[#0F172A]",
            )}
          >
            {plan.name}
          </h3>
        </div>

        <div className="mt-4 flex items-baseline justify-center gap-1">
          <span
            className={cn(
              "font-display text-5xl font-bold tracking-tight",
              isFeatured ? "text-white" : "text-[#0F172A]",
            )}
          >
            {plan.price}
          </span>
        </div>

        <p
          className={cn(
            "mt-1.5 text-sm font-medium",
            isFeatured ? "text-indigo-200" : "text-[#475569]",
          )}
        >
          {plan.period}
        </p>

        {plan.savings ? (
          <span
            className={cn(
              "mt-2.5 inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold",
              isFeatured
                ? "bg-white/15 text-[#38BDF8]"
                : "bg-indigo-50 text-[#4F46E5]",
            )}
          >
            {plan.savings}
          </span>
        ) : (
          <span className="mt-2.5 inline-flex rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-[#475569]">
            Sem fidelidade
          </span>
        )}
      </header>

      <div
        className={cn(
          "my-5 h-px w-full",
          isFeatured ? "bg-white/15" : "bg-[#EEF2F9]",
        )}
        aria-hidden="true"
      />

      <ul className="space-y-2.5 text-sm flex-1">
        {PLAN_FEATURES.map((f) => (
          <li key={f} className="flex items-start gap-2.5">
            <span
              className={cn(
                "mt-0.5 grid size-4 shrink-0 place-items-center rounded-full",
                isFeatured
                  ? "bg-[#0EA5E9]/25 text-[#38BDF8]"
                  : "bg-indigo-50 text-[#4F46E5]",
              )}
              aria-hidden="true"
            >
              <Check className="size-3 stroke-[2.75]" />
            </span>
            <span className={isFeatured ? "text-slate-200" : "text-[#475569]"}>{f}</span>
          </li>
        ))}
      </ul>

      <div className="mt-7 flex flex-col gap-2.5">
        <WhatsAppButton
          href={CHECKOUT_URL}
          keyword={plan.keyword}
          label="Assinar Agora"
          variant={isFeatured ? "sky" : "primary"}
          className="w-full"
        />
        <WhatsAppButton
          keyword={`Teste Grátis ${plan.name} GTV Player`}
          label="Fazer Teste Grátis"
          variant={isFeatured ? "ghost-dark" : "ghost"}
          size="sm"
          className="w-full"
        />
      </div>
    </article>
  );
}
