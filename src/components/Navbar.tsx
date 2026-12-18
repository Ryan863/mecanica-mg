"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowRight, Menu, Phone, X } from "lucide-react";
import { COMPANY, CONTACTS, HOURS, NAV_LINKS } from "@/config/site-data";

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleBtnRef = useRef<HTMLButtonElement>(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    if (!menuOpen) {
      document.body.style.overflow = "";
      if (wasOpenRef.current) {
        toggleBtnRef.current?.focus();
      }
      wasOpenRef.current = false;
      return;
    }

    wasOpenRef.current = true;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <header className="sticky top-0 z-50 h-[72px] w-full border-b border-white/10 bg-[#0A0A0B]/78 backdrop-blur-md">
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
          <a
            href="#inicio"
            aria-label={`${COMPANY.tradeName} — Voltar ao início`}
            className="flex shrink-0 items-center py-1"
          >
            <Image
              src="/images/logo-mg.png"
              alt={`Logo oficial ${COMPANY.tradeName}`}
              width={701}
              height={264}
              priority
              className="h-9 w-auto object-contain sm:h-11"
            />
          </a>

          <nav
            aria-label="Navegação principal"
            className="hidden items-center gap-7 lg:flex"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-[11px] font-medium tracking-[0.18em] text-zinc-200 uppercase transition-colors hover:text-[#F26522]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <a
              href={CONTACTS.phonePrimary.href}
              className="hidden items-center gap-2 text-[11px] font-medium tracking-[0.12em] text-zinc-300 transition-colors hover:text-[#F26522] xl:inline-flex tabular-nums"
            >
              <Phone className="h-3.5 w-3.5 text-[#F26522]" aria-hidden="true" />
              <span>{CONTACTS.phonePrimary.display}</span>
            </a>

            <a
              href={CONTACTS.whatsappDefaultUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden min-h-[44px] items-center gap-2 rounded-sm bg-[#F26522] px-5 py-2.5 text-[11px] font-bold tracking-[0.16em] text-[#0A0A0B] uppercase transition-colors hover:bg-[#D95316] sm:inline-flex"
            >
              <span>AGENDAR SERVIÇO</span>
              <ArrowRight className="h-3.5 w-3.5 stroke-[2.2]" aria-hidden="true" />
            </a>

            <button
              ref={toggleBtnRef}
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={menuOpen ? "Fechar menu de navegação" : "Abrir menu de navegação"}
              className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-white/15 bg-white/5 text-white transition-colors hover:border-[#F26522] hover:text-[#F26522] lg:hidden"
            >
              {menuOpen ? (
                <X className="h-5 w-5 stroke-[1.8]" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5 stroke-[1.8]" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div
          id="mobile-navigation-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Menu de navegação"
          className="fixed inset-0 z-40 flex flex-col justify-between bg-[#0A0A0B] px-6 pt-24 pb-8 text-white lg:hidden"
        >
          <nav aria-label="Navegação mobile" className="flex flex-col border-t border-white/10">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[56px] items-center justify-between border-b border-white/10 py-3 font-display text-2xl font-semibold tracking-tight text-white uppercase transition-colors hover:text-[#F26522]"
              >
                <span className="flex items-baseline gap-4">
                  <span className="font-sans text-xs font-semibold tracking-[0.2em] text-[#F26522] tabular-nums">
                    {item.number}
                  </span>
                  <span>{item.label}</span>
                </span>
                <ArrowRight className="h-5 w-5 text-zinc-400" aria-hidden="true" />
              </a>
            ))}
          </nav>

          <div className="space-y-4">
            <a
              href={CONTACTS.whatsappDefaultUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-sm bg-[#F26522] px-6 py-3.5 text-xs font-bold tracking-[0.18em] text-[#0A0A0B] uppercase transition-colors hover:bg-[#D95316]"
            >
              <span>AGENDAR PELO WHATSAPP</span>
              <ArrowRight className="h-4 w-4 stroke-[2.2]" aria-hidden="true" />
            </a>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4 text-xs text-zinc-400">
              <a
                href={CONTACTS.phonePrimary.href}
                className="inline-flex min-h-[44px] items-center gap-2 text-zinc-200 tabular-nums hover:text-[#F26522]"
              >
                <Phone className="h-3.5 w-3.5 text-[#F26522]" aria-hidden="true" />
                <span>{CONTACTS.phonePrimary.display}</span>
              </a>
              <span className="tabular-nums">
                {HOURS.weekdaysLabel}: {HOURS.weekdaysTime}
              </span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
