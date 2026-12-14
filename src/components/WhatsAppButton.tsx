import { WhatsAppIcon } from "./WhatsAppIcon";
import { whatsappUrl } from "@/lib/whatsapp";
import { rewriteAttendantUrl, useAttendant } from "@/lib/attendant";
import { cn } from "@/lib/utils";

interface Props {
  href?: string;
  keyword?: string;
  label: string;
  variant?: "primary" | "secondary" | "whatsapp" | "ghost" | "ghost-dark" | "sky";
  size?: "sm" | "md" | "lg";
  className?: string;
  ariaLabel?: string;
}

const base =
  "inline-flex items-center justify-center gap-2 font-semibold rounded-full transition-all duration-200 will-change-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

const variants = {
  primary:
    "bg-[#4F46E5] text-white shadow-sm hover:bg-[#4338CA] hover:shadow-[0_14px_30px_-10px_rgba(79,70,229,0.5)]",
  sky: "bg-[#0EA5E9] text-white shadow-sm hover:bg-[#0284C7] hover:shadow-[0_14px_30px_-10px_rgba(14,165,233,0.5)]",
  secondary:
    "bg-white text-[#0F172A] border border-[#DDE3EC] shadow-xs hover:border-[#4F46E5]/50 hover:text-[#4F46E5]",
  whatsapp:
    "bg-[#16A34A] text-white shadow-sm hover:bg-[#15803D] hover:shadow-[0_14px_30px_-10px_rgba(22,163,74,0.45)]",
  ghost:
    "bg-transparent text-[#334155] border border-[#DDE3EC] hover:bg-slate-100 hover:text-[#0F172A]",
  "ghost-dark":
    "bg-white/10 text-white border border-white/25 hover:bg-white/20",
};

const sizes = {
  sm: "px-4 py-2 text-sm",
  md: "px-5 py-2.5 text-sm sm:text-base",
  lg: "px-6 py-3.5 text-base sm:text-lg",
};

export function WhatsAppButton({
  href,
  keyword = "GTV Player",
  label,
  variant = "primary",
  size = "md",
  className,
  ariaLabel,
}: Props) {
  const attendant = useAttendant();
  const resolvedHref = rewriteAttendantUrl(href ?? whatsappUrl(keyword), attendant, undefined, keyword);
  return (
    <a
      href={resolvedHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel ?? `${label} via WhatsApp`}
      className={cn(base, variants[variant], sizes[size], className)}
    >
      <WhatsAppIcon className="size-5 shrink-0" />
      <span>{label}</span>
    </a>
  );
}
