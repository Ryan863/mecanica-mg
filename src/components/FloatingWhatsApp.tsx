"use client";

import { MessageCircle } from "lucide-react";
import { COMPANY, CONTACTS } from "@/config/site-data";

export function FloatingWhatsApp() {
  return (
    <aside
      aria-label={`Atendimento WhatsApp ${COMPANY.tradeName}`}
      className="fixed right-5 bottom-5 z-40"
    >
      <a
        id="floating-whatsapp-btn"
        href={CONTACTS.whatsappDefaultUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Conversar no WhatsApp ${CONTACTS.whatsappDisplay}`}
        className="group relative inline-flex min-h-[48px] min-w-[48px] items-center justify-center gap-2.5 rounded-sm border border-[#F26522]/75 bg-[#0A0A0B]/95 px-3.5 text-white backdrop-blur-md transition-colors hover:bg-[#F26522] hover:text-[#0A0A0B] sm:px-5"
      >
        <span className="relative flex h-2.5 w-2.5 shrink-0" aria-hidden="true">
          <span className="absolute inline-flex h-full w-full rounded-full bg-[#F26522] opacity-75 motion-safe:animate-ping group-hover:bg-[#0A0A0B]" />
          <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#F26522] group-hover:bg-[#0A0A0B]" />
        </span>
        <MessageCircle
          className="h-5 w-5 shrink-0 stroke-[2]"
          aria-hidden="true"
        />
        <span className="hidden text-[11px] font-bold tracking-[0.16em] uppercase sm:inline">
          WhatsApp
        </span>
      </a>
    </aside>
  );
}
