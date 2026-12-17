import Image from "next/image";
import { ArrowRight, CheckCircle2, CreditCard, ShieldCheck } from "lucide-react";
import { COMPANY, CONTACTS, DIFFERENTIALS, buildWhatsAppUrl } from "@/config/site-data";

export function IntegratedStructureSection() {
  const partsWhatsappUrl = buildWhatsAppUrl(
    "Olá! Vim pelo site da Mecânica e Autopeças MG e gostaria de consultar peças e disponibilidade na seção de autopeças."
  );

  return (
    <section
      id="autopecas"
      className="scroll-mt-20 border-y border-white/10 bg-[#141416] py-20 text-white sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="scroll-reveal-group grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left sticky column: Integrated workshop + parts photo */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-24">
              <p className="text-[11px] font-bold tracking-[0.22em] text-[#F26522] uppercase">
                02 / ESTRUTURA INTEGRADA
              </p>
              <h2 className="mt-3 font-display text-3xl leading-[1.08] font-bold tracking-tight text-white uppercase sm:text-4xl">
                Oficina e seção de peças no mesmo endereço.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-zinc-300 sm:text-base">
                Quando um caminhão para, cada hora conta. Na{" "}
                <strong className="font-semibold text-white">
                  {COMPANY.tradeName}
                </strong>
                , o diagnóstico no box se conecta direto ao balcão de
                autopeças novas e usadas — sem correria entre fornecedores.
              </p>

              <div className="mt-7 overflow-hidden rounded-sm border border-white/10 bg-[#0A0A0B]">
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src="/images/srv-pecas.jpg"
                    alt="Seção de autopeças para caminhões, ônibus e utilitários na Mecânica e Autopeças MG"
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex items-center justify-between gap-4 border-t border-white/10 px-4 py-3 text-[11px] tracking-[0.14em] text-zinc-300 uppercase">
                  <span>BALCÃO DIESEL • NOVAS &amp; USADAS</span>
                  <span className="font-bold text-[#F26522] tabular-nums">
                    DESDE 2013
                  </span>
                </div>
              </div>

              <a
                href={partsWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-sm bg-[#F26522] px-6 py-3 text-xs font-bold tracking-[0.18em] text-[#0A0A0B] uppercase transition-colors hover:bg-[#D95316] sm:w-auto"
              >
                <span>CONSULTAR PEÇA NO WHATSAPP</span>
                <ArrowRight className="h-4 w-4 stroke-[2.2]" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Right column: 4 technical differentials */}
          <div
            id="diferenciais"
            className="scroll-mt-24 flex flex-col justify-between lg:col-span-7"
          >
            <div className="divide-y divide-white/10 border-y border-white/10">
              {DIFFERENTIALS.map((item) => (
                <article
                  key={item.number}
                  className="grid grid-cols-1 gap-4 py-7 sm:grid-cols-12 sm:gap-6 sm:py-8"
                >
                  <div className="sm:col-span-3">
                    <span className="font-display text-3xl font-bold tracking-tight text-[#F26522] tabular-nums sm:text-4xl">
                      {item.number}
                    </span>
                    <p className="mt-1 text-[10px] font-semibold tracking-[0.2em] text-zinc-400 uppercase">
                      {item.tag}
                    </p>
                  </div>
                  <div className="sm:col-span-9">
                    <h3 className="font-display text-xl font-bold tracking-tight text-white uppercase sm:text-2xl">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-zinc-300 sm:text-base">
                      {item.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>

            {/* Factual infrastructure strip */}
            <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="flex items-start gap-3 rounded-sm border border-white/10 bg-[#0A0A0B]/70 p-4">
                <ShieldCheck
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#F26522]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-bold tracking-wide text-white uppercase">
                    Fundada em 11/07/2013
                  </p>
                  <p className="mt-0.5 text-xs text-zinc-400 tabular-nums">
                    +13 anos de situação ativa
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-sm border border-white/10 bg-[#0A0A0B]/70 p-4">
                <CreditCard
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#F26522]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-bold tracking-wide text-white uppercase">
                    Crédito, Débito &amp; NFC
                  </p>
                  <p className="mt-0.5 text-xs text-zinc-400">
                    Pagamento por aproximação
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 rounded-sm border border-white/10 bg-[#0A0A0B]/70 p-4">
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#F26522]"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-bold tracking-wide text-white uppercase">
                    Estrutura Completa
                  </p>
                  <p className="mt-0.5 text-xs text-zinc-400">
                    Banheiro para clientes
                  </p>
                </div>
              </div>
            </div>

            <p className="mt-5 text-xs text-zinc-400">
              Dúvidas técnicas ou orçamento imediato? Fale direto pelo WhatsApp{" "}
              <a
                href={CONTACTS.whatsappDefaultUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#F26522] underline-offset-4 hover:underline tabular-nums"
              >
                {CONTACTS.whatsappDisplay}
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
