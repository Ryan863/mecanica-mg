import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { CONTACTS, HERO_PILLARS } from "@/config/site-data";

export function HeroSection() {
  return (
    <section
      id="inicio"
      className="relative -mt-[72px] flex min-h-[96vh] w-full flex-col justify-between overflow-hidden bg-[#0A0A0B] pt-[72px] text-white"
    >
      {/* Full-bleed background photography — building unobstructed in upper-middle */}
      <div
        aria-hidden="true"
        className="hero-bg-parallax pointer-events-none absolute inset-0"
      >
        <Image
          src="/images/hero-desktop.jpg"
          alt="Fachada e boxes da Mecânica e Autopeças MG na Rodovia Contorno Sul, em Videira - SC"
          fill
          priority
          fetchPriority="high"
          sizes="100vw"
          className="hidden object-cover object-[center_22%] md:block"
        />
        <Image
          src="/images/hero-mobile.jpg"
          alt="Galpão da Mecânica e Autopeças MG em Videira - SC"
          fill
          priority
          fetchPriority="high"
          sizes="100vw"
          className="block object-cover object-[center_38%] md:hidden"
        />

        {/* Top subtle fade for seamless Navbar contrast */}
        <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#0A0A0B]/80 via-[#0A0A0B]/30 to-transparent" />

        {/* Bottom-up cinematic scrim over gravel yard, leaving building sharp above */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0B] via-[#0A0A0B]/92 via-[46%] to-transparent md:via-[38%]" />
      </div>

      {/* Top subtle architectural metadata bar */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl justify-end px-5 pt-4 sm:px-8 sm:pt-5">
        <div className="hero-reveal inline-flex items-center gap-2.5 rounded-sm border border-white/15 bg-[#0A0A0B]/70 px-3.5 py-1.5 backdrop-blur-md">
          <span
            className="h-2 w-2 rounded-full bg-[#F26522]"
            aria-hidden="true"
          />
          <span className="text-[10px] font-semibold tracking-[0.2em] text-zinc-100 uppercase tabular-nums sm:text-[11px]">
            ROD. CONTORNO SUL, 480 • VIDEIRA - SC
          </span>
        </div>
      </div>

      {/* Lower asymmetric 12-column editorial stage */}
      <div className="relative z-10 mx-auto mt-auto w-full max-w-7xl px-5 pt-56 pb-8 sm:px-8 sm:pt-56 lg:pt-64">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-7">
            <div className="hero-reveal mb-4 flex items-center gap-3">
              <span className="h-[2px] w-9 bg-[#F26522]" aria-hidden="true" />
              <p className="text-[11px] font-semibold tracking-[0.22em] text-zinc-200 uppercase">
                LINHA PESADA &amp; DIESEL • VIDEIRA - SC • DESDE 2013
              </p>
            </div>

            <h1 className="hero-reveal font-display text-3xl leading-[1.03] font-bold tracking-tight text-white uppercase sm:text-5xl lg:text-[3.5rem]">
              Força, precisão e{" "}
              <span className="text-[#F26522]">autopeças</span> para manter sua
              frota na estrada.
              <span className="sr-only">
                {" "}
                — Mecânica e Autopeças MG em Videira - SC
              </span>
            </h1>
          </div>

          <div className="hero-reveal flex flex-col justify-end lg:col-span-5 lg:border-l lg:border-white/15 lg:pl-8">
            <p className="text-sm leading-relaxed text-zinc-300 sm:text-base">
              Manutenção de caminhões, ônibus e utilitários em Videira - SC:
              caixa de direção testada em máquina, câmbio, suspensão, chassis
              dentro das normas técnicas e seção completa de peças no mesmo
              endereço.
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={CONTACTS.whatsappDefaultUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-sm bg-[#F26522] px-6 py-3 text-xs font-bold tracking-[0.16em] text-[#0A0A0B] uppercase transition-colors hover:bg-[#D95316]"
              >
                <span>ORÇAMENTO NO WHATSAPP</span>
                <ArrowRight
                  className="h-4 w-4 stroke-[2.2]"
                  aria-hidden="true"
                />
              </a>

              <a
                href="#servicos"
                className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-sm border border-white/30 bg-white/[0.04] px-6 py-3 text-xs font-semibold tracking-[0.16em] text-white uppercase backdrop-blur-sm transition-colors hover:border-[#F26522] hover:bg-white/[0.08]"
              >
                <span>VER SERVIÇOS</span>
                <ArrowRight
                  className="h-4 w-4 stroke-[1.8]"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Full-width architectural hairline pillar bar */}
      <div className="hero-reveal relative z-10 w-full border-t border-white/15 bg-[#0A0A0B]/85 backdrop-blur-md">
        <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-white/10 px-5 sm:grid-cols-2 sm:divide-y-0 sm:px-8 lg:grid-cols-4 lg:divide-x lg:pr-36">
          {HERO_PILLARS.map((pillar) => (
            <div
              key={pillar.number}
              className="py-4 sm:px-5 lg:py-5 lg:first:pl-0 lg:last:pr-0"
            >
              <div className="mb-1.5 flex items-center gap-2.5">
                <span className="text-[11px] font-bold tracking-[0.2em] text-[#F26522] tabular-nums">
                  {pillar.number}
                </span>
                <span className="h-px w-6 bg-white/20" aria-hidden="true" />
              </div>
              <h2 className="font-display text-sm font-bold tracking-tight text-white uppercase sm:text-base">
                {pillar.title}
              </h2>
              <p className="mt-0.5 text-xs leading-relaxed text-zinc-300 tabular-nums">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
