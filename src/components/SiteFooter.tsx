import { Link } from "@tanstack/react-router";
import { WhatsAppButton } from "./WhatsAppButton";
import { WHATSAPP_DISPLAY } from "@/lib/whatsapp";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-20 border-t border-[#DDE3EC] bg-white">
      <div className="container-page grid gap-10 py-14 md:grid-cols-4">
        <div className="md:col-span-2">
          <Link to="/" className="inline-flex items-center gap-2.5 font-display text-xl font-bold text-[#0F172A]">
            <img
              src="/logo.webp"
              alt="Logotipo GTV Player"
              title="GTV Player"
              width={36}
              height={36}
              loading="lazy"
              decoding="async"
              className="size-9 rounded-xl shadow-xs transition-transform duration-200 hover:scale-105 drop-shadow-sm"
            />
            <span>GTV Player</span>
          </Link>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-[#475569]">
            GTV Player reúne mais de 35.000 canais ao vivo, filmes, séries e esportes em 4K H265 com ativação rápida pelo código 98653 e atendimento humano todos os dias no WhatsApp.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <WhatsAppButton keyword="GTV Player" label="Falar no WhatsApp" variant="whatsapp" size="sm" />
            <span className="text-xs font-medium text-[#475569]">WhatsApp: {WHATSAPP_DISPLAY}</span>
          </div>
        </div>

        <div>
          <h2 className="font-display text-xs font-bold tracking-[0.14em] text-[#0F172A] uppercase">
            Navegação
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm text-[#475569]">
            <li><Link to="/planos" className="hover:text-[#4F46E5] transition-colors">Planos GTV Player</Link></li>
            <li><Link to="/beneficios" className="hover:text-[#4F46E5] transition-colors">Benefícios</Link></li>
            <li><Link to="/como-funciona" className="hover:text-[#4F46E5] transition-colors">Como Funciona (Cód. 98653)</Link></li>
            <li><Link to="/teste" className="hover:text-[#4F46E5] transition-colors">Teste Grátis</Link></li>
            <li><Link to="/blog" className="hover:text-[#4F46E5] transition-colors">Blog e Tutoriais</Link></li>
            <li><Link to="/faq" className="hover:text-[#4F46E5] transition-colors">Perguntas Frequentes</Link></li>
          </ul>
        </div>

        <div>
          <h2 className="font-display text-xs font-bold tracking-[0.14em] text-[#0F172A] uppercase">
            Suporte &amp; Legal
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm text-[#475569]">
            <li><Link to="/contato" className="hover:text-[#4F46E5] transition-colors">Contato no WhatsApp</Link></li>
            <li><Link to="/politica-de-privacidade" className="hover:text-[#4F46E5] transition-colors">Política de Privacidade</Link></li>
            <li><Link to="/termos-de-uso" className="hover:text-[#4F46E5] transition-colors">Termos de Uso</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-[#EEF2F9] bg-[#F5F7FA]">
        <div className="container-page flex flex-col items-center justify-between gap-2 py-5 text-xs text-[#475569] sm:flex-row">
          <p>© {year} GTV Player. Todos os direitos reservados.</p>
          <p>Código de ativação 98653 • Smart TV, Google TV, Android TV, TV Box e Mobile</p>
        </div>
      </div>
    </footer>
  );
}
