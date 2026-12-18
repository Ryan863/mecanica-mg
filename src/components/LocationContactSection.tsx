import {
  Clock,
  CreditCard,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Share2,
} from "lucide-react";
import { COMPANY, CONTACTS, HOURS, LOCATION } from "@/config/site-data";

export function LocationContactSection() {
  return (
    <section
      id="localizacao"
      className="scroll-mt-20 bg-white py-20 text-[#0A0A0B] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="scroll-reveal-group max-w-2xl">
          <p className="text-[11px] font-bold tracking-[0.22em] text-[#C2410C] uppercase">
            05 / LOCALIZAÇÃO &amp; CONTATO
          </p>
          <h2 className="mt-3 font-display text-3xl leading-[1.08] font-bold tracking-tight text-[#0A0A0B] uppercase sm:text-4xl">
            Na Rodovia Contorno Sul, acesso direto para veículos pesados.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-zinc-600">
            Localização estratégica entre os bairros Menegola e São Francisco /
            Santa Lúcia, em Videira - SC, facilitando manobra e entrada de
            caminhões e ônibus.
          </p>
        </div>

        <div
          id="contato"
          className="scroll-reveal-group scroll-mt-24 mt-10 grid grid-cols-1 overflow-hidden rounded-sm border border-zinc-900/15 lg:grid-cols-12"
        >
          {/* Left column: Dark industrial contact & hours panel */}
          <div className="flex flex-col justify-between bg-[#0A0A0B] p-7 text-white sm:p-9 lg:col-span-5">
            <div className="space-y-7">
              <div>
                <div className="flex items-center gap-2 text-[11px] font-bold tracking-[0.2em] text-[#F26522] uppercase">
                  <MapPin className="h-4 w-4 stroke-[2]" aria-hidden="true" />
                  <span>ENDEREÇO DA OFICINA</span>
                </div>
                <p className="mt-2.5 text-base font-semibold leading-snug text-white">
                  {LOCATION.street}
                </p>
                <p className="mt-1 text-sm text-zinc-300">
                  {LOCATION.reference}
                </p>
                <p className="mt-1 text-sm text-zinc-400 tabular-nums">
                  {LOCATION.city} - {LOCATION.state} • CEP {LOCATION.postalCode}
                </p>
              </div>

              <div className="border-t border-white/10 pt-6">
                <div className="flex items-center gap-2 text-[11px] font-bold tracking-[0.2em] text-[#F26522] uppercase">
                  <Clock className="h-4 w-4 stroke-[2]" aria-hidden="true" />
                  <span>HORÁRIOS DE ATENDIMENTO</span>
                </div>
                <dl className="mt-3 space-y-2 text-sm">
                  <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-2">
                    <dt className="text-zinc-300">{HOURS.weekdaysLabel}</dt>
                    <dd className="font-semibold text-white tabular-nums">
                      {HOURS.weekdaysTime}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-2">
                    <dt className="text-zinc-300">{HOURS.saturdayLabel}</dt>
                    <dd className="font-semibold text-white tabular-nums">
                      {HOURS.saturdayTime}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-4">
                    <dt className="text-zinc-400">{HOURS.sundayLabel}</dt>
                    <dd className="text-zinc-400">{HOURS.sundayTime}</dd>
                  </div>
                </dl>
                <p className="mt-3 text-xs font-medium text-[#F26522]">
                  • {HOURS.note}
                </p>
              </div>

              <div className="border-t border-white/10 pt-6">
                <p className="text-[11px] font-bold tracking-[0.2em] text-[#F26522] uppercase">
                  CANAIS DIRETOS
                </p>
                <ul className="mt-3 space-y-2.5 text-sm">
                  <li>
                    <a
                      href={CONTACTS.whatsappDefaultUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-2.5 font-semibold text-white transition-colors hover:text-[#F26522] tabular-nums"
                    >
                      <MessageCircle
                        className="h-4 w-4 shrink-0 text-[#F26522]"
                        aria-hidden="true"
                      />
                      <span>WhatsApp: {CONTACTS.whatsappDisplay}</span>
                    </a>
                  </li>
                  <li className="flex flex-wrap gap-x-5 gap-y-2">
                    <a
                      href={CONTACTS.phonePrimary.href}
                      className="inline-flex min-h-[44px] items-center gap-2 text-zinc-200 transition-colors hover:text-[#F26522] tabular-nums"
                    >
                      <Phone
                        className="h-4 w-4 shrink-0 text-zinc-400"
                        aria-hidden="true"
                      />
                      <span>
                        {CONTACTS.phonePrimary.display} ({CONTACTS.phonePrimary.label})
                      </span>
                    </a>
                    <a
                      href={CONTACTS.phoneSecondary.href}
                      className="inline-flex min-h-[44px] items-center gap-2 text-zinc-200 transition-colors hover:text-[#F26522] tabular-nums"
                    >
                      <Phone
                        className="h-4 w-4 shrink-0 text-zinc-400"
                        aria-hidden="true"
                      />
                      <span>
                        {CONTACTS.phoneSecondary.display} ({CONTACTS.phoneSecondary.label})
                      </span>
                    </a>
                  </li>
                  <li>
                    <a
                      href={`mailto:${CONTACTS.email}`}
                      className="inline-flex min-h-[44px] items-center gap-2.5 break-all text-zinc-200 transition-colors hover:text-[#F26522]"
                    >
                      <Mail
                        className="h-4 w-4 shrink-0 text-zinc-400"
                        aria-hidden="true"
                      />
                      <span>{CONTACTS.email}</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href={CONTACTS.facebook.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-2.5 text-zinc-200 transition-colors hover:text-[#F26522]"
                    >
                      <Share2
                        className="h-4 w-4 shrink-0 text-zinc-400"
                        aria-hidden="true"
                      />
                      <span>
                        Facebook: {CONTACTS.facebook.name} ({CONTACTS.facebook.handle})
                      </span>
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            <div className="mt-7 flex items-center gap-2.5 border-t border-white/10 pt-5 text-xs text-zinc-400">
              <CreditCard
                className="h-4 w-4 shrink-0 text-[#F26522]"
                aria-hidden="true"
              />
              <span>
                Crédito, débito e NFC • Banheiro para clientes no local
              </span>
            </div>
          </div>

          {/* Right column: Map embed + GPS action bar */}
          <div className="flex flex-col justify-between bg-[#F4F4F5] lg:col-span-7">
            <div className="relative min-h-[340px] flex-1 bg-zinc-200 sm:min-h-[420px]">
              <iframe
                title={`Mapa de localização — ${COMPANY.tradeName} em Videira - SC`}
                src={LOCATION.mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full min-h-[340px] w-full border-0 sm:min-h-[420px]"
              />
            </div>

            <div className="flex flex-col gap-3 border-t border-zinc-900/12 bg-[#F4F4F5] p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
              <div>
                <p className="text-xs font-bold tracking-[0.14em] text-[#0A0A0B] uppercase">
                  {COMPANY.tradeName}
                </p>
                <p className="mt-0.5 text-xs text-zinc-600">
                  Rodovia Contorno Sul, nº 480 — Videira - SC
                </p>
              </div>

              <div className="flex flex-col gap-2.5 sm:flex-row">
                <a
                  href={LOCATION.mapsSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm border border-zinc-900/20 bg-white px-4 py-2.5 text-[11px] font-bold tracking-[0.14em] text-[#0A0A0B] uppercase transition-colors hover:border-[#0A0A0B]"
                >
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>ABRIR NO GOOGLE MAPS</span>
                </a>
                <a
                  href={LOCATION.mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm bg-[#F26522] px-4 py-2.5 text-[11px] font-bold tracking-[0.14em] text-[#0A0A0B] uppercase transition-colors hover:bg-[#D95316]"
                >
                  <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>TRAÇAR ROTA</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
