import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { FaqItem } from "@/content/faq";
import { cn } from "@/lib/utils";

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="mx-auto max-w-3xl space-y-3">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div
            key={item.q}
            className={cn(
              "rounded-2xl border bg-white transition-all duration-200",
              isOpen
                ? "border-[#4F46E5]/45 shadow-[0_12px_28px_-16px_rgba(79,70,229,0.22)]"
                : "border-[#DDE3EC] hover:border-slate-300",
            )}
          >
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={`faq-panel-${i}`}
              onClick={() => setOpen(isOpen ? null : i)}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
            >
              <span className="font-display text-base font-bold text-[#0F172A] sm:text-lg">
                {item.q}
              </span>
              <span
                className={cn(
                  "grid size-8 shrink-0 place-items-center rounded-full transition-colors",
                  isOpen
                    ? "bg-[#4F46E5] text-white"
                    : "bg-[#EEF2F9] text-[#475569]",
                )}
                aria-hidden="true"
              >
                <ChevronDown
                  className={cn("size-4 transition-transform duration-200", isOpen && "rotate-180")}
                />
              </span>
            </button>
            {isOpen && (
              <div
                id={`faq-panel-${i}`}
                className="border-t border-[#EEF2F9] px-5 pt-4 pb-5 text-sm leading-relaxed text-[#475569] sm:px-6 sm:text-base"
              >
                {item.a}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
