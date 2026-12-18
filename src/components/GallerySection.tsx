import Image from "next/image";

const WIDE = {
  src: "/images/gal-fachada.jpg",
  alt: "Fachada do galpão da Mecânica e Autopeças MG na Rodovia Contorno Sul, em Videira - SC, com box amplos para veículos pesados",
  label: "Fachada & boxes para linha pesada",
};

const TILES = [
  {
    number: "01",
    src: "/images/gal-maquina.jpg",
    alt: "Máquina de teste hidráulico para caixas de direção na oficina da Mecânica e Autopeças MG",
    label: "Bancada de teste de caixa de direção",
  },
  {
    number: "02",
    src: "/images/gal-estoque.jpg",
    alt: "Prateleiras do estoque de autopeças da Mecânica e Autopeças MG em Videira - SC",
    label: "Estoque de autopeças no mesmo endereço",
  },
  {
    number: "03",
    src: "/images/gal-mecanico.jpg",
    alt: "Mecânico da equipe MG cortando peça de aço com esmerilhadeira na oficina",
    label: "Corte e preparo de peças em aço",
  },
] as const;

export function GallerySection() {
  return (
    <section
      id="estrutura"
      className="scroll-mt-20 border-y border-white/10 bg-[#0A0A0B] py-20 text-white sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="scroll-reveal-group flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-[11px] font-bold tracking-[0.22em] text-[#F26522] uppercase">
              04 / A ESTRUTURA POR DENTRO
            </p>
            <h2 className="mt-3 font-display text-3xl leading-[1.08] font-bold tracking-tight text-white uppercase sm:text-4xl">
              Galpão novo, boxes amplos e estoque pronto para o balcão.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-zinc-400">
            Fotos reais da oficina em Videira - SC: a bancada de teste, o
            estoque e a equipe trabalhando.
          </p>
        </div>

        <div className="scroll-reveal-group mt-10 space-y-4">
          <figure className="group relative aspect-[16/9] overflow-hidden rounded-sm border border-white/10 bg-[#141416] sm:aspect-[21/9]">
            <Image
              src={WIDE.src}
              alt={WIDE.alt}
              fill
              sizes="(max-width: 1280px) 100vw, 1200px"
              className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
            />
            <figcaption className="absolute bottom-0 left-0 flex items-center gap-3 bg-[#0A0A0B]/85 px-4 py-2.5 text-[11px] font-semibold tracking-[0.16em] text-white uppercase backdrop-blur-sm">
              <span className="h-px w-6 bg-[#F26522]" aria-hidden="true" />
              {WIDE.label}
            </figcaption>
          </figure>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {TILES.map((tile) => (
              <figure
                key={tile.number}
                className="group relative aspect-[4/5] overflow-hidden rounded-sm border border-white/10 bg-[#141416]"
              >
                <Image
                  src={tile.src}
                  alt={tile.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0A0A0B]/85 via-transparent to-transparent"
                />
                <figcaption className="absolute right-0 bottom-0 left-0 flex items-baseline gap-3 p-4">
                  <span className="text-[11px] font-bold tracking-[0.2em] text-[#F26522] tabular-nums">
                    {tile.number}
                  </span>
                  <span className="text-xs font-semibold tracking-[0.12em] text-white uppercase">
                    {tile.label}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
