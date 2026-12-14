import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { WhatsAppButton } from "./WhatsAppButton";
import { CHECKOUT_URL } from "@/lib/whatsapp";

const NAV = [
  { to: "/", label: "Início" },
  { to: "/planos", label: "Planos" },
  { to: "/beneficios", label: "Benefícios" },
  { to: "/como-funciona", label: "Como Funciona" },
  { to: "/teste", label: "Teste Grátis" },
  { to: "/faq", label: "FAQ" },
  { to: "/blog", label: "Blog" },
  { to: "/contato", label: "Contato" },
] as const;

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur-md">
      {/* Thin Nordic Electric Indigo Top Strip */}
      <div
        className="h-1 w-full bg-gradient-to-r from-[#4F46E5] via-[#0EA5E9] to-[#4F46E5]"
        aria-hidden="true"
      />

      <div className="container-page flex h-16 items-center justify-between gap-4">
        <Link
          to="/"
          className="flex items-center gap-2.5 font-display text-xl font-bold text-[#0F172A]"
          aria-label="GTV Player — Página inicial"
        >
          <img
            src="/logo.webp"
            alt="Logotipo GTV Player"
            title="GTV Player — Código 98653"
            width={36}
            height={36}
            decoding="async"
            className="size-9 rounded-xl shadow-xs transition-transform duration-200 hover:scale-105 drop-shadow-sm"
          />
          <span className="tracking-tight">GTV Player</span>
          <span className="hidden xl:inline-flex items-center rounded-full border border-indigo-200 bg-indigo-50 px-2.5 py-0.5 text-[11px] font-semibold text-[#4F46E5]">
            Cód. 98653
          </span>
        </Link>

        <nav aria-label="Navegação principal" className="hidden lg:flex items-center gap-0.5">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="rounded-lg px-3 py-2 text-sm font-medium text-[#475569] transition-colors hover:bg-slate-100 hover:text-[#0F172A]"
              activeProps={{
                className: "bg-indigo-50 text-[#4F46E5] font-semibold",
              }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:block">
          <WhatsAppButton
            href={CHECKOUT_URL}
            keyword="Assinatura GTV Player"
            label="Assinar Agora"
            variant="primary"
            size="sm"
          />
        </div>

        <button
          type="button"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          className="lg:hidden inline-flex size-11 items-center justify-center rounded-xl border border-slate-200 text-[#0F172A] hover:bg-slate-100"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden border-t border-slate-200 bg-white">
          <nav aria-label="Menu móvel" className="container-page py-4 flex flex-col gap-1">
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3.5 py-3 text-base font-medium text-[#475569] hover:bg-slate-100 hover:text-[#0F172A]"
                activeProps={{
                  className: "bg-indigo-50 text-[#4F46E5] font-semibold",
                }}
              >
                {item.label}
              </Link>
            ))}
            <WhatsAppButton
              href={CHECKOUT_URL}
              keyword="Assinatura GTV Player"
              label="Assinar Agora"
              variant="primary"
              className="mt-3 w-full"
            />
          </nav>
        </div>
      )}
    </header>
  );
}
