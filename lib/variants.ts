import { content, natalBf } from "@/lib/content";

export type Theme = "gold" | "black" | "natal";

export type Variant = {
  theme: Theme;
  // Trechos entre *asteriscos* ganham o destaque dourado; "\n" quebra a linha no desktop.
  headline: string;
  // Condições curtas exibidas sob o formulário (garantia, etc.).
  footnote?: string;
  // Sem endsAt, o cronômetro conta até o fim do mês corrente.
  countdown?: { label: string; endsAt?: string };
  // Antes desta data (ISO com fuso) a barra mostra só o rótulo, sem os números.
  // Decidido no client, então vale o relógio de quem acessa, não a data do build.
  countdownVisibleFrom?: string;
  // Marca no topo/rodapé da lp-12 (padrão "natal").
  brandLogo?: "natal" | "alpha";
  // Seção de vídeo da Universidade FFM logo após os depoimentos.
  universidade?: boolean;
  // Galeria de fotos do palestrante logo após o hero.
  palestrante?: boolean;
  // "agendamento": composição estilo Laquila (components/sections/agendamento-*)
  // + página /[variant]/agendamento. "black-friday": components/black-friday-landing.
  // Sem layout, usa a composição padrão.
  layout?: "agendamento" | "black-friday" | "natal";
  // Só no layout "black-friday": "natal" troca a copy pela da lp-12 e liga os enfeites (lp-13).
  edition?: "natal";
  // edition "natal": enfeites também no celular (false = celular sem enfeites, como a lp-11).
  mobileDecor?: boolean;
};


export const variants = {
  "lp-01": {
    theme: "gold",
    headline:
      "Utilize nosso serviço de marketing, e *se não gostar devolvemos o seu dinheiro*",
  },
  "lp-02": {
    theme: "gold",
    headline:
      "Aplique o método que vai *dobrar o faturamento do seu delivery* e caso você não goste devolvemos o seu dinheiro",
  },
  "lp-03": {
    theme: "gold",
    headline:
      "Aplique o método que vai fazer o seu restaurante *crescer 3x mais* e caso você não goste devolvemos o seu dinheiro",
  },
  "lp-04": {
    theme: "gold",
    headline:
      "Com apenas *2.000 reais* vamos entregar o restaurante dos seus sonhos em apenas *30 dias*",
  },
  "lp-05": {
    theme: "black",
    headline:
      "Vamos copiar e colar o mesmo método que fez a Alpha's Pizzaria *faturar 400k* no seu restaurante, e se não aumentarmos suas vendas devolvemos o seu dinheiro",
  },
  "lp-06": {
    theme: "black",
    headline:
      "Aumente seu faturamento com marketing\ne aprenda como aumentar a produção\nda sua cozinha *de GRAÇA!*",
    countdown: { label: "Essa condição gratuita encerra em", endsAt: "2026-11-19T23:59:59-03:00" },
    universidade: true,
    palestrante: true,
  },
  "lp-07": {
    theme: "black",
    headline:
      "*Terceirize o seu marketing* e dobre o faturamento do seu restaurante nos próximos 6 meses",
  },
  "lp-08": {
    theme: "black",
    headline:
      "*Terceirize o seu marketing* e dobre o faturamento do seu delivery nos próximos 3 meses",
  },
  "lp-09": {
    theme: "black",
    headline:
      "Seu restaurante precisa de uma assessoria que *nasceu dentro do food service*",
    layout: "agendamento",
  },
  "lp-10": {
    theme: "black",
    headline:
      "Seu restaurante precisa de uma assessoria que *nasceu dentro do food service*",
    layout: "agendamento",
  },
  "lp-11": {
    theme: "black",
    headline: content.blackFriday.hero.title,
    countdown: { label: content.blackFriday.hero.chapeu, endsAt: "2026-11-27T23:59:59-03:00" },
    layout: "black-friday",
  },
  "lp-12": {
    theme: "natal",
    headline: content.natal.hero.title,
    countdown: { label: content.natal.hero.chapeu, endsAt: "2026-12-21T23:59:59-03:00" },
    countdownVisibleFrom: "2026-12-15T00:00:00-03:00",
    brandLogo: "natal",
    layout: "natal",
  },
  "lp-13": {
    theme: "black",
    headline: natalBf.hero.title,
    countdown: { label: natalBf.hero.chapeu, endsAt: "2026-12-21T23:59:00-03:00" },
    layout: "black-friday",
    edition: "natal",
    mobileDecor: false,
  },
} as const satisfies Record<string, Variant>;

export type VariantSlug = keyof typeof variants;

export const variantSlugs = Object.keys(variants) as VariantSlug[];

export function isVariantSlug(value: string): value is VariantSlug {
  return value in variants;
}

export function hasAgendamento(slug: string): slug is VariantSlug {
  return isVariantSlug(slug) && (variants[slug] as Variant).layout === "agendamento";
}

export const agendamentoSlugs = variantSlugs.filter(hasAgendamento);

// Extrai o slug da variação a partir da URL de entrada da sessão (landingUrl).
export function variantFromUrl(url: string | null | undefined): string | null {
  if (!url) return null;
  const match = url.match(/\/(lp-\d{2})(?:[/?#]|$)/);
  return match ? match[1] : null;
}
