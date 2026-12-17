import { ArrowRight, CalendarCheck2, ClipboardCheck, PackageSearch, Wrench } from "lucide-react";
import { HOURS, PROCESS_STEPS } from "@/config/site-data";

const STEP_ICONS = [CalendarCheck2, Wrench, PackageSearch, ClipboardCheck] as const;

export function ProcessSection() {
  return (
    <section
      id="processo"
      className="scroll-mt-20 border-b border-zinc-900/12 bg-[#F4F4F5] py-20 text-[#0A0A0B] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="scroll-reveal-group flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-[11px] font-bold tracking-[0.22em] text-[#C2410C] uppercase">
              03 / FLUXO DE ATENDIMENTO
            </p>
            <h2 className="mt-3 font-display text-3xl leading-[1.08] font-bold tracking-tight text-[#0A0A0B] uppercase sm:text-4xl">
              Do primeiro chamado até o caminhão liberado para rodar.
            </h2>
          </div>

          <div className="inline-flex w-fit items-center gap-2 rounded-sm border border-zinc-900/15 bg-white px-4 py-2.5 text-xs font-semibold tracking-[0.14em] text-[#0A0A0B] uppercase">
            <span className="h-2 w-2 rounded-full bg-[#F26522]" aria-hidden="true" />
            <span>{HOURS.note}</span>
          </div>
        </div>

        <div className="scroll-reveal-group mt-10 grid grid-cols-1 gap-px border border-zinc-900/12 bg-zinc-900/12 md:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((step, index) => {
            const Icon = STEP_ICONS[index] ?? Wrench;
            return (
              <article
                key={step.number}
                className="flex flex-col justify-between bg-white p-6 sm:p-7"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-display text-3xl font-bold tracking-tight text-[#C2410C] tabular-nums">
                      {step.number}
                    </span>
                    <div className="flex items-center gap-2 text-zinc-400">
                      <Icon className="h-5 w-5 stroke-[1.75] text-[#0A0A0B]" aria-hidden="true" />
                      {index < PROCESS_STEPS.length - 1 && (
                        <ArrowRight
                          className="hidden h-4 w-4 text-zinc-400 lg:block"
                          aria-hidden="true"
                        />
                      )}
                    </div>
                  </div>

                  <h3 className="mt-6 font-display text-lg font-bold tracking-tight text-[#0A0A0B] uppercase">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-600">
                    {step.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-zinc-900/10 pt-4 text-[11px] font-semibold tracking-[0.16em] text-zinc-500 uppercase tabular-nums">
                  Etapa {step.number} de 04
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
