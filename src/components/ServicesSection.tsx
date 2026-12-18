"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import {
  ROUTINE_SERVICES,
  SERVICE_CATEGORIES,
  SERVICES,
  type ServiceCategoryId,
} from "@/config/site-data";

export function ServicesSection() {
  const [activeCategory, setActiveCategory] =
    useState<ServiceCategoryId>("todos");

  const filteredServices =
    activeCategory === "todos"
      ? SERVICES
      : SERVICES.filter((service) => service.category === activeCategory);

  const isFiltered = activeCategory !== "todos";

  return (
    <section
      id="servicos"
      className="scroll-mt-20 bg-white py-20 text-[#0A0A0B] sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="scroll-reveal-group flex flex-col gap-8 border-b border-zinc-900/12 pb-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-[11px] font-bold tracking-[0.22em] text-[#C2410C] uppercase">
              01 / ESPECIALIDADES &amp; PEÇAS
            </p>
            <h2 className="mt-3 font-display text-3xl leading-[1.08] font-bold tracking-tight text-[#0A0A0B] uppercase sm:text-4xl lg:text-[2.75rem]">
              Seleção direta de serviço ou autopeça para o seu bruto.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-zinc-600">
              Escolha a frente que seu caminhão, ônibus ou utilitário precisa
              agora e abra o atendimento direto no WhatsApp já com o assunto
              especificado.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filtrar serviços por categoria"
            className="flex flex-wrap gap-2"
          >
            {SERVICE_CATEGORIES.map((category) => {
              const active = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setActiveCategory(category.id)}
                  className={`min-h-[44px] rounded-sm px-4 py-2.5 text-[11px] font-semibold tracking-[0.16em] uppercase transition-colors ${
                    active
                      ? "bg-[#0A0A0B] text-white"
                      : "border border-zinc-900/15 bg-[#F4F4F5] text-zinc-700 hover:border-[#C2410C] hover:text-[#0A0A0B]"
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-12">
          {filteredServices.map((service) => {
            const colClass = isFiltered
              ? filteredServices.length === 1
                ? "md:col-span-8"
                : "md:col-span-6"
              : service.gridSpan;

            const aspectClass = isFiltered
              ? "aspect-[16/10]"
              : service.aspectClass;

            return (
              <article
                key={service.id}
                className={`${colClass} group flex flex-col overflow-hidden rounded-sm border border-zinc-900/12 bg-[#F4F4F5] transition-colors hover:border-zinc-900/30`}
              >
                <div
                  className={`relative w-full overflow-hidden bg-[#141416] ${aspectClass}`}
                >
                  <Image
                    src={service.image}
                    alt={service.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 55vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#0A0A0B]/70 via-transparent to-transparent"
                  />
                  <div className="absolute top-4 left-4 flex items-center gap-2">
                    <span className="rounded-sm bg-[#0A0A0B]/90 px-2.5 py-1 text-[11px] font-bold tracking-[0.18em] text-[#F26522] tabular-nums">
                      {service.number}
                    </span>
                    <span className="rounded-sm border border-white/15 bg-[#0A0A0B]/80 px-2.5 py-1 text-[10px] font-semibold tracking-[0.16em] text-white uppercase backdrop-blur-sm">
                      {service.badge}
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <div>
                    <h3 className="font-display text-xl font-bold tracking-tight text-[#0A0A0B] uppercase sm:text-2xl">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-zinc-700">
                      {service.description}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      {service.highlights.map((item) => (
                        <span
                          key={item}
                          className="rounded-sm border border-zinc-900/12 bg-white px-2.5 py-1 text-[11px] font-medium text-zinc-800"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 border-t border-zinc-900/10 pt-5">
                    <a
                      href={service.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-2 text-xs font-bold tracking-[0.16em] text-[#C2410C] uppercase transition-colors hover:text-[#0A0A0B]"
                    >
                      <span>SOLICITAR ORÇAMENTO</span>
                      <ArrowRight
                        className="h-4 w-4 stroke-[2] transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Serviços básicos & rotina de estrada */}
        <div className="scroll-reveal-group mt-14 overflow-hidden rounded-sm border border-zinc-900/15 bg-[#F4F4F5]">
          <div className="flex flex-col gap-2 bg-[#0A0A0B] px-6 py-5 text-white sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <div>
              <p className="text-[10px] font-bold tracking-[0.22em] text-[#F26522] uppercase">
                SERVIÇOS BÁSICOS &amp; ROTINA DE ESTRADA
              </p>
              <h3 className="mt-1 font-display text-lg font-bold tracking-tight text-white uppercase sm:text-xl">
                Troca de lona, cubo, molejo e preventiva no dia a dia.
              </h3>
            </div>
            <span className="text-[11px] font-semibold tracking-[0.16em] text-zinc-300 uppercase">
              PEÇAS NO BALCÃO + BOX NO MESMO ENDEREÇO
            </span>
          </div>

          <div className="grid grid-cols-1 gap-px bg-zinc-900/12 sm:grid-cols-2 lg:grid-cols-4">
            {ROUTINE_SERVICES.map((item) => (
              <a
                key={item.number}
                href={item.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-h-[132px] flex-col justify-between bg-white p-5 transition-colors hover:bg-[#0A0A0B] hover:text-white"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold tracking-[0.2em] text-[#C2410C] tabular-nums group-hover:text-[#F26522]">
                      {item.number}
                    </span>
                    <ArrowRight
                      className="h-3.5 w-3.5 text-zinc-400 transition-transform group-hover:translate-x-0.5 group-hover:text-[#F26522]"
                      aria-hidden="true"
                    />
                  </div>
                  <h4 className="mt-3 font-display text-base font-bold tracking-tight text-[#0A0A0B] uppercase group-hover:text-white">
                    {item.title}
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-zinc-600 group-hover:text-zinc-300">
                    {item.detail}
                  </p>
                </div>
                <span className="mt-4 text-[10px] font-bold tracking-[0.16em] text-[#C2410C] uppercase group-hover:text-[#F26522]">
                  ORÇAR NO WHATSAPP
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
