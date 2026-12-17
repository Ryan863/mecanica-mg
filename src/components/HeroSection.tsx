import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { CONTACTS, HERO_PILLARS } from "@/config/site-data";

export function HeroSection() {
  return (
    <section
      id="inicio"
      className="relative -mt-[72px] flex min-h-[92vh] w-full flex-col justify-between overflow-hidden bg-[#0A0A0B] pt-[72px] text-white"
    >
      {/* Full-bleed background photography */}
      <div
        aria-hidden="true"
        className="hero-bg-parallax pointer-events-none absolute inset-0"
      >
        <Image
          src="/images/hero-desktop.jpg"
          alt="Caminhão diesel pesado em box industrial da Mecânica e Autopeças MG em Videira - SC"
          fill
          priority
          fetchPriority="high"
          sizes="100vw"
          className="hidden object-cover object-center md:block"
        />
        <Image
          src="/images/hero-mobile.jpg"
          alt="Caminhão diesel pesado em oficina industrial Mecânica e Autopeças MG"
          fill
          priority
          fetchPriority="high"
          sizes="100vw"
          className="block object-cover object-center md:hidden"
        />

        {/* Editorial directional scrim */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0B] via-[#0A0A0B]/88 to-[#0A0A0B]/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0B] via-transparent to-[#0A0A0B]/55" />
      </div>

      {/* Main editorial copy */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-5 pt-12 pb-10 sm:px-8 sm:pt-16">
        <div className="max-w-3xl">
          <div className="hero-reveal mb-6 flex items-center gap-3">
            <span className="h-[2px] w-9 bg-[#F26522]" aria-hidden="true" />
            <p className="text-[11px] font-semibold tracking-[0.22em] text-zinc-200 uppercase">
              LINHA PESADA &amp; DIESEL • VIDEIRA - SC • DESDE 2013
            </p>
          </div>

          <h1 className="hero-reveal font-display text-4xl leading-[1.02] font-bold tracking-tight text-white uppercase sm:text-5xl lg:text-[3.85rem]">
            Força, precisão e{" "}
            <span className="text-[#F26522]">autopeças</span> para manter sua
            frota na estrada.
            <span className="sr-only">
              {" "}
              — Mecânica e Autopeças MG em Videira - SC
            </span>
          </h1>

          <p className="hero-reveal mt-6 max-w-2xl text-base leading-relaxed text-zinc-300 sm:text-lg">
            Manutenção de caminhões, ônibus e utilitários em Videira - SC:
            caixa de direção testada em máquina, câmbio, suspensão, chassis
            dentro das normas técnicas e seção completa de peças no mesmo
            endereço.
          </p>

          <div className="hero-reveal mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
            <a
              href={CONTACTS.whatsappDefaultUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-sm bg-[#F26522] px-6 py-3 text-xs font-bold tracking-[0.18em] text-[#0A0A0B] uppercase transition-colors hover:bg-[#D95316]"
            >
              <span>ORÇAMENTO NO WHATSAPP</span>
              <ArrowRight className="h-4 w-4 stroke-[2.2]" aria-hidden="true" />
            </a>

            <a
              href="#servicos"
              className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-sm border border-white/25 bg-white/[0.03] px-6 py-3 text-xs font-semibold tracking-[0.18em] text-white uppercase backdrop-blur-sm transition-colors hover:border-[#F26522] hover:bg-white/[0.08]"
            >
              <span>VER SERVIÇOS</span>
              <ArrowRight className="h-4 w-4 stroke-[1.8]" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom 4 translucent pillars over full-bleed hero */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pb-8 sm:px-8 sm:pb-10">
        <div className="hero-reveal grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {HERO_PILLARS.map((pillar) => (
            <div
              key={pillar.number}
              className="rounded-sm border border-white/10 bg-white/[0.04] p-5 backdrop-blur-md transition-colors hover:border-[#F26522]/45"
            >
              <div className="mb-2 flex items-center justify-between">
                <span className="text-[11px] font-bold tracking-[0.2em] text-[#F26522] tabular-nums">
                  {pillar.number}
                </span>
                <span className="h-px w-8 bg-white/15" aria-hidden="true" />
              </div>
              <h2 className="font-display text-base font-bold tracking-tight text-white uppercase">
                {pillar.title}
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-zinc-300 tabular-nums">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
