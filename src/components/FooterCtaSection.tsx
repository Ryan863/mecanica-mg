import Image from "next/image";
import { ArrowRight, Phone } from "lucide-react";
import { COMPANY, CONTACTS, LOCATION, NAV_LINKS } from "@/config/site-data";

export function FooterCtaSection() {
  return (
    <footer className="bg-[#0A0A0B] text-white">
      {/* Closing cinematic CTA banner */}
      <div className="relative overflow-hidden border-t border-white/10 py-24 sm:py-32">
        <Image
          src="/images/footer-oficina.jpg"
          alt="Pátio e oficina linha pesada da Mecânica e Autopeças MG ao entardecer"
          fill
          sizes="100vw"
          className="object-cover object-center opacity-40"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0A0A0B] via-[#0A0A0B]/75 to-[#0A0A0B]/60"
        />

        <div className="relative z-10 mx-auto max-w-5xl px-5 text-center sm:px-8">
          <p className="text-[11px] font-bold tracking-[0.24em] text-[#F26522] uppercase">
            ATENDIMENTO EM VIDEIRA - SC • DESDE 2013
          </p>
          <h2 className="mt-4 font-display text-3xl leading-[1.08] font-bold tracking-tight text-white uppercase sm:text-4xl lg:text-5xl">
            Precisa de revisão, reparo ou autopeças para seu caminhão em
            Videira?
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base text-zinc-300">
            Fale direto com a equipe técnica da {COMPANY.tradeName} para
            agendar o box ou consultar peças novas e usadas no balcão.
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
            <a
              href={CONTACTS.whatsappDefaultUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-sm bg-[#F26522] px-7 py-3.5 text-xs font-bold tracking-[0.18em] text-[#0A0A0B] uppercase transition-colors hover:bg-[#D95316] sm:w-auto"
            >
              <span>CHAMAR NO WHATSAPP</span>
              <ArrowRight className="h-4 w-4 stroke-[2.2]" aria-hidden="true" />
            </a>

            <a
              href={CONTACTS.phonePrimary.href}
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-sm border border-white/25 bg-white/[0.04] px-6 py-3.5 text-xs font-semibold tracking-[0.16em] text-white uppercase transition-colors hover:border-[#F26522] sm:w-auto tabular-nums"
            >
              <Phone className="h-4 w-4 text-[#F26522]" aria-hidden="true" />
              <span>LIGAR: {CONTACTS.phonePrimary.display}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Institutional footer */}
      <div className="border-t border-white/10 bg-[#0A0A0B] py-12">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-5 sm:px-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Image
              src="/images/logo-mg.png"
              alt={`Logo ${COMPANY.tradeName}`}
              width={701}
              height={264}
              className="h-11 w-auto object-contain"
            />
            <p className="mt-4 text-sm font-semibold text-white">
              {COMPANY.legalName}
            </p>
            <p className="mt-1 text-xs text-zinc-400 tabular-nums">
              CNPJ: {COMPANY.cnpj} • Fundação: {COMPANY.foundingDisplay}
            </p>
            <p className="mt-2 text-xs leading-relaxed text-zinc-400">
              {LOCATION.fullAddress}
            </p>
          </div>

          <div className="lg:col-span-3">
            <p className="text-[11px] font-bold tracking-[0.2em] text-[#F26522] uppercase">
              NAVEGAÇÃO
            </p>
            <ul className="mt-4 space-y-2.5 text-xs tracking-[0.14em] text-zinc-300 uppercase">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-flex min-h-[32px] items-center transition-colors hover:text-[#F26522]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <p className="text-[11px] font-bold tracking-[0.2em] text-[#F26522] uppercase">
              ATIVIDADES &amp; CNAES
            </p>
            <ul className="mt-4 space-y-2 text-xs leading-relaxed text-zinc-400">
              {COMPANY.cnaes.map((cnae) => (
                <li key={cnae.code}>
                  <span className="font-semibold text-zinc-200 tabular-nums">
                    {cnae.code}
                  </span>{" "}
                  — {cnae.label}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mx-auto mt-10 flex max-w-7xl flex-col items-start justify-between gap-3 border-t border-white/10 px-5 pt-6 text-[11px] text-zinc-500 sm:flex-row sm:items-center sm:px-8">
          <p>
            © {new Date().getFullYear()} {COMPANY.tradeName}. Todos os direitos
            reservados.
          </p>
          <p className="tabular-nums">
            WhatsApp {CONTACTS.whatsappDisplay} • {CONTACTS.email}
          </p>
        </div>
      </div>
    </footer>
  );
}
