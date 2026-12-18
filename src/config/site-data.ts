export const SITE_URL = "https://mecanica-mg-seven.vercel.app";

export const COMPANY = {
  tradeName: "Mecânica e Autopeças MG",
  legalName: "Mecânica e Autopeças MG Ltda",
  cnpj: "18.485.533/0001-76",
  foundingDisplay: "11/07/2013",
  foundingIso: "2013-07-11",
  yearsActiveLabel: "+13 Anos",
  cnaes: [
    {
      code: "45.20-0-01",
      label: "Manutenção e reparação mecânica de veículos automotores",
    },
    {
      code: "45.20-0-02",
      label: "Serviços de lanternagem ou funilaria e pintura",
    },
    {
      code: "45.30-7-04",
      label: "Comércio a varejo de peças e acessórios usados e novos",
    },
  ],
} as const;

const WHATSAPP_DIGITS = "5549999613299";

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_DIGITS}?text=${encodeURIComponent(message)}`;
}

export const CONTACTS = {
  whatsappDigits: WHATSAPP_DIGITS,
  whatsappDisplay: "(49) 99961-3299",
  whatsappDefaultUrl:
    "https://wa.me/5549999613299?text=Ol%C3%A1%21+Vim+pelo+site+da+Mec%C3%A2nica+e+Autope%C3%A7as+MG+e+gostaria+de+um+or%C3%A7amento+ou+agendamento.",
  phonePrimary: {
    display: "(49) 3563-1463",
    href: "tel:+554935631463",
    label: "Principal",
  },
  phoneSecondary: {
    display: "(49) 3566-4842",
    href: "tel:+554935664842",
    label: "Secundário",
  },
  email: "financeiromecanicamg@gmail.com",
  facebook: {
    name: "Mecanica auto peças mg",
    handle: "@mecanicamg",
    url: "https://www.facebook.com/mecanicamg",
  },
} as const;

// Coordenadas do perfil oficial no Google Maps
const MAPS_COORDS = "-27.0148848,-51.1306273";

export const LOCATION = {
  street: "Rodovia Contorno Sul Luiz Henrique da Silveira, nº 480",
  reference: "Entre os bairros Menegola e São Francisco / Santa Lúcia",
  city: "Videira",
  state: "SC",
  postalCode: "89567-899",
  fullAddress:
    "Rodovia Contorno Sul Luiz Henrique da Silveira, nº 480 — entre os bairros Menegola e São Francisco / Santa Lúcia, Videira - SC, CEP 89567-899",
  mapsSearchUrl: `https://www.google.com/maps/search/?api=1&query=${MAPS_COORDS}`,
  mapsDirectionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${MAPS_COORDS}`,
  mapsEmbedUrl: `https://maps.google.com/maps?q=${MAPS_COORDS}&t=&z=16&ie=UTF8&iwloc=&output=embed`,
} as const;

export const HOURS = {
  weekdaysLabel: "Segunda a Sexta",
  weekdaysTime: "08h00 às 18h00",
  saturdayLabel: "Sábado",
  saturdayTime: "08h00 às 12h00",
  sundayLabel: "Domingo",
  sundayTime: "Fechado",
  note: "Agendamento recomendado",
} as const;

export const NAV_LINKS = [
  { number: "01", label: "SERVIÇOS", href: "#servicos" },
  { number: "02", label: "AUTOPEÇAS", href: "#autopecas" },
  { number: "03", label: "DIFERENCIAIS", href: "#diferenciais" },
  { number: "04", label: "LOCALIZAÇÃO", href: "#localizacao" },
  { number: "05", label: "CONTATO", href: "#contato" },
] as const;

export const HERO_PILLARS = [
  {
    number: "01",
    title: "+13 Anos de Atuação",
    description: "Desde julho de 2013 em Videira - SC",
  },
  {
    number: "02",
    title: "Oficina + Autopeças",
    description: "Diagnóstico, peça e reparo no mesmo lugar",
  },
  {
    number: "03",
    title: "Linha Pesada & Diesel",
    description: "Caminhões, ônibus e utilitários",
  },
  {
    number: "04",
    title: "Agendamento Fácil",
    description: "Seg a Sex 08h–18h • Sáb 08h–12h",
  },
] as const;

export type ServiceCategoryId = "todos" | "mecanica" | "estrutura" | "autopecas";

export interface ServiceItem {
  id: string;
  number: string;
  category: Exclude<ServiceCategoryId, "todos">;
  badge: string;
  title: string;
  description: string;
  highlights: readonly [string, string];
  image: string;
  alt: string;
  gridSpan: string;
  aspectClass: string;
  whatsappUrl: string;
}

export const SERVICE_CATEGORIES: readonly {
  id: ServiceCategoryId;
  label: string;
}[] = [
  { id: "todos", label: "Todos" },
  { id: "mecanica", label: "Mecânica Pesada" },
  { id: "estrutura", label: "Estrutura & Cabine" },
  { id: "autopecas", label: "Autopeças" },
];

export const SERVICES: readonly ServiceItem[] = [
  {
    id: "caixa-direcao",
    number: "01",
    category: "mecanica",
    badge: "Teste em Máquina",
    title: "Caixa de Direção",
    description:
      "Manutenção, troca, recuperação e testes em bancada hidráulica específica para assegurar pressão, estanqueidade e precisão antes da montagem.",
    highlights: ["Bancada de testes dedicada", "Recuperação e troca completa"],
    image: "/images/srv-direcao.jpg",
    alt: "Máquina de teste hidráulico de caixas de direção na oficina da Mecânica e Autopeças MG, em Videira - SC",
    gridSpan: "md:col-span-7",
    aspectClass: "aspect-[16/10]",
    whatsappUrl: buildWhatsAppUrl(
      "Olá! Vim pelo site da Mecânica e Autopeças MG e preciso de orçamento para Caixa de Direção (com teste em máquina)."
    ),
  },
  {
    id: "cambio",
    number: "02",
    category: "mecanica",
    badge: "Transmissão Pesada",
    title: "Câmbio",
    description:
      "Revisão completa, reparo e substituição de caixas de câmbio para caminhões, ônibus e utilitários com inspeção de engrenagens e sincronizados.",
    highlights: ["Desmontagem e ajuste técnico", "Reparo e substituição"],
    image: "/images/srv-cambio.jpg",
    alt: "Caixa de câmbio diesel aberta em bancada de aço para revisão de engrenagens pesadas",
    gridSpan: "md:col-span-5",
    aspectClass: "aspect-[4/3]",
    whatsappUrl: buildWhatsAppUrl(
      "Olá! Vim pelo site da Mecânica e Autopeças MG e gostaria de orçamento para revisão ou reparo de Câmbio."
    ),
  },
  {
    id: "suspensao",
    number: "03",
    category: "mecanica",
    badge: "Parte Rodante & Freio",
    title: "Molejo, Suspensão & Freios",
    description:
      "Manutenção preventiva e corretiva de feixes de molas (molejo), troca de lonas de freio, revisão de cubos e rolamentos, amortecedores, pinos e embuchamentos.",
    highlights: ["Troca de lona e cubo", "Molejo e feixe de molas"],
    image: "/images/srv-suspensao.jpg",
    alt: "Estoque de feixes de molas e componentes de suspensão pesada na Mecânica e Autopeças MG",
    gridSpan: "md:col-span-4",
    aspectClass: "aspect-[4/3]",
    whatsappUrl: buildWhatsAppUrl(
      "Olá! Vim pelo site da Mecânica e Autopeças MG e preciso de orçamento para molejo, suspensão, cubo ou troca de lona de freio."
    ),
  },
  {
    id: "chassis",
    number: "04",
    category: "estrutura",
    badge: "Normas Técnicas",
    title: "Alongamento & Encurtamento de Chassis",
    description:
      "Adequação estrutural de entre-eixos para implementos rodoviários com alinhamento rigoroso, solda certificada e conformidade técnica.",
    highlights: ["Dentro das normas técnicas", "Alinhamento estrutural"],
    image: "/images/srv-chassis.jpg",
    alt: "Mecânico da equipe MG cortando peça de aço com esmerilhadeira na oficina em Videira - SC",
    gridSpan: "md:col-span-8",
    aspectClass: "aspect-[16/9]",
    whatsappUrl: buildWhatsAppUrl(
      "Olá! Vim pelo site da Mecânica e Autopeças MG e gostaria de informações sobre Alongamento ou Encurtamento de Chassis."
    ),
  },
  {
    id: "autopecas",
    number: "05",
    category: "autopecas",
    badge: "Novas & Usadas",
    title: "Comércio de Autopeças",
    description:
      "Balcão especializado com peças e acessórios novos e usados para caminhões, ônibus e utilitários — agilidade imediata para frotas e motoristas.",
    highlights: ["Peças novas e usadas", "Pronta consulta no balcão"],
    image: "/images/srv-pecas.jpg",
    alt: "Prateleiras do estoque de autopeças para linha pesada na Mecânica e Autopeças MG, Videira - SC",
    gridSpan: "md:col-span-7",
    aspectClass: "aspect-[16/10]",
    whatsappUrl: buildWhatsAppUrl(
      "Olá! Vim pelo site da Mecânica e Autopeças MG e gostaria de consultar disponibilidade de Autopeças."
    ),
  },
  {
    id: "funilaria-pintura",
    number: "06",
    category: "estrutura",
    badge: "Mecânica Geral & Cabine",
    title: "Mecânica Geral, Funilaria & Pintura",
    description:
      "Atendimento completo de manutenção mecânica diesel, lanternagem, funilaria estrutural e pintura automotiva para recuperar seu bruto.",
    highlights: ["Mecânica geral diesel", "Lanternagem e pintura"],
    image: "/images/srv-funilaria.jpg",
    alt: "Cabine de caminhão pesado em preparação e pintura dentro de cabine técnica",
    gridSpan: "md:col-span-5",
    aspectClass: "aspect-[4/3]",
    whatsappUrl: buildWhatsAppUrl(
      "Olá! Vim pelo site da Mecânica e Autopeças MG e preciso de orçamento para Mecânica Geral, Funilaria ou Pintura."
    ),
  },
];

export const ROUTINE_SERVICES = [
  {
    number: "01",
    title: "Troca de Lona de Freio",
    detail: "Lonas, patins, tambores, catracas e revisão de freio a ar.",
    whatsappUrl: buildWhatsAppUrl(
      "Olá! Vim pelo site da Mecânica e Autopeças MG e preciso de orçamento para Troca de Lona de Freio."
    ),
  },
  {
    number: "02",
    title: "Revisão de Cubo & Rolamentos",
    detail: "Desmontagem, limpeza, troca de retentores, rolamentos e graxa.",
    whatsappUrl: buildWhatsAppUrl(
      "Olá! Vim pelo site da Mecânica e Autopeças MG e preciso de orçamento para Revisão de Cubo e Rolamentos."
    ),
  },
  {
    number: "03",
    title: "Molejo & Feixe de Molas",
    detail: "Troca de lâminas, arqueamento, grampos, pinos e buchas.",
    whatsappUrl: buildWhatsAppUrl(
      "Olá! Vim pelo site da Mecânica e Autopeças MG e preciso de orçamento para Molejo e Feixe de Molas."
    ),
  },
  {
    number: "04",
    title: "Embuchamento & Eixo Dianteiro",
    detail: "Manga de eixo, terminais, barras de direção e folgas na rodante.",
    whatsappUrl: buildWhatsAppUrl(
      "Olá! Vim pelo site da Mecânica e Autopeças MG e preciso de orçamento para Embuchamento e Eixo Dianteiro."
    ),
  },
  {
    number: "05",
    title: "Embreagem & Acionamento",
    detail: "Substituição de kit embreagem, platô, disco, rolamento e servo.",
    whatsappUrl: buildWhatsAppUrl(
      "Olá! Vim pelo site da Mecânica e Autopeças MG e preciso de orçamento para Embreagem e Acionamento."
    ),
  },
  {
    number: "06",
    title: "Cardan & Cruzetas",
    detail: "Troca de cruzetas, rolamento de centro e revisão de folgas.",
    whatsappUrl: buildWhatsAppUrl(
      "Olá! Vim pelo site da Mecânica e Autopeças MG e preciso de orçamento para Cardan e Cruzetas."
    ),
  },
  {
    number: "07",
    title: "Óleo & Filtros Diesel",
    detail: "Troca de óleo de motor, câmbio e diferencial com filtros.",
    whatsappUrl: buildWhatsAppUrl(
      "Olá! Vim pelo site da Mecânica e Autopeças MG e preciso de orçamento para Troca de Óleo e Filtros Diesel."
    ),
  },
  {
    number: "08",
    title: "Cuícas, Válvulas & Ar",
    detail: "Reparo de vazamentos de ar, cuícas de freio e conexões pneumáticas.",
    whatsappUrl: buildWhatsAppUrl(
      "Olá! Vim pelo site da Mecânica e Autopeças MG e preciso de orçamento para Cuícas, Válvulas e Sistema de Ar."
    ),
  },
] as const;

export const DIFFERENTIALS = [
  {
    number: "01",
    tag: "PRECISÃO HIDRÁULICA",
    title: "Teste de Caixa de Direção em Máquina",
    description:
      "Recuperação e aferição em bancada própria antes da instalação no caminhão, garantindo funcionamento comprovado e zero retrabalho na estrada.",
  },
  {
    number: "02",
    tag: "ENGENHARIA DE CHASSIS",
    title: "Chassis Dentro das Normas Técnicas",
    description:
      "Alongamento e encurtamento de chassis executados com gabarito, reforços estruturais e padrão técnico exigido para regularização e carga.",
  },
  {
    number: "03",
    tag: "ESTOQUE NO LOCAL",
    title: "Seção de Autopeças Especializada",
    description:
      "Comércio de peças e acessórios novos e usados para caminhões, ônibus e linha pesada integrado ao box — menos tempo de veículo parado.",
  },
  {
    number: "04",
    tag: "ATENDIMENTO PRÁTICO",
    title: "Agilidade, Conforto & Facilidade",
    description:
      "Pagamento facilitado via cartões de crédito, débito e aproximação (NFC), estrutura com banheiro para clientes e agendamento recomendado.",
  },
] as const;

export const PROCESS_STEPS = [
  {
    number: "01",
    title: "Contato & Agendamento pelo WhatsApp",
    description:
      "Envie o modelo do veículo, o sintoma ou a peça necessária pelo WhatsApp (49) 99961-3299 e reserve seu horário na oficina.",
  },
  {
    number: "02",
    title: "Diagnóstico Técnico na Oficina",
    description:
      "Inspeção direta no box diesel na Rodovia Contorno Sul, avaliando direção, câmbio, suspensão, chassi e componentes mecânicos.",
  },
  {
    number: "03",
    title: "Separação da Peça & Orçamento Transparente",
    description:
      "Integração imediata com nossa seção de autopeças novas e usadas, entregando orçamento claro antes da execução.",
  },
  {
    number: "04",
    title: "Reparo, Teste & Liberação do Veículo",
    description:
      "Montagem com rigor técnico, testes em máquina quando aplicável e liberação segura para o caminhão voltar a rodar.",
  },
] as const;
