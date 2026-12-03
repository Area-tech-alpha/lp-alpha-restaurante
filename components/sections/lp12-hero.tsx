import Image from "next/image";
import NatalBrandLogo from "@/components/ui/natal-brand-logo";
import AlphaMark from "@/components/ui/alpha-mark";
import NatalGift from "@/components/ui/natal-gift";
import { NatalFita, NatalObject } from "@/components/ui/natal-ornament";
import { renderItalics, splitMarked } from "@/components/ui/natal-marked";
import { content } from "@/lib/content";

const { hero, cta } = content.natal;
const title = splitMarked(hero.title);

// Faturamento do maior para o menor, como na lp-11.
const fields = {
  faturamento: { options: [...content.form.fields.faturamento.options].reverse() },
};

// Primeira dobra (REF-primeira-dobra-1440). Desktop: oferta monumental à esquerda,
// presente no centro cortado pela base (atrás do card), fita entrando pela borda
// esquerda e form à direita. Celular: logo → H1 → H2 → form → presente menor (mesma ordem do DOM;
// "Você ainda leva" fica só no desktop).
export default function Lp12Hero({ variant, brand = "natal" }: { variant: string; brand?: "natal" | "alpha" }) {
  return (
    <section
      aria-labelledby="lp12-titulo"
      className="natal-hero natal-cinematic relative overflow-hidden px-5 pt-4 pb-[230px] sm:px-8 lg:px-[110px] min-[1360px]:px-[60px] lg:pt-4 lg:pb-16 natal-hero-fold"
    >
      <AlphaMark className="natal-mark-bg natal-mark-hero" />
      <NatalFita className="natal-hero-fita" />
      <NatalObject
        src="/lp-12/presente-veludo-vermelho.webp"
        width={1023}
        height={1088}
        sizes="(min-width: 1024px) 520px, 230px"
        priority
        className="natal-hero-presente"
      />

      <div className="relative z-[2] mx-auto max-w-[1240px]">
        {/* Linha da marca só no desktop; no celular o H1 vem logo após a barra. */}
        <div className="natal-hero-logo hidden border-b border-[rgba(255,241,216,0.18)] pb-3 lg:block">
          <NatalBrandLogo brand={brand} where="hero" />
        </div>

        <div className="natal-hero-grid grid grid-cols-1 lg:mt-6 lg:grid-cols-[minmax(0,1fr)_440px] lg:grid-rows-[auto_1fr] lg:items-start lg:gap-x-12 lg:gap-y-[18px]">
          <div className="lg:col-start-1 lg:row-start-1">
            <h1 id="lp12-titulo" className="natal-h1 text-balance lg:text-wrap">
              <span className="natal-h1-offer">{renderItalics(title.marked, "")}</span>
              {title.after}
            </h1>
          </div>

          <div className="mt-2.5 max-w-[600px] lg:mt-0 lg:max-w-none lg:col-start-1 lg:row-start-2">
            <h2 className="natal-h2">
              {hero.subtitle}
            </h2>
            <p className="natal-bonus-line mt-2 lg:hidden">
              <Image
                src="/lp-12/laco-champagne.webp"
                alt=""
                width={1146}
                height={1135}
                sizes="16px"
                className="mt-0.5 h-4 w-4 shrink-0"
              />
              <span>{hero.mobileBonusLine}</span>
            </p>
            {/* Bloco "Você ainda leva:" só no desktop; no celular vale a linha curta acima. */}
            <div className="hidden lg:block">
            <h3 className="natal-bonus-label mt-[22px]">{hero.bonusTitle}</h3>
            <ul className="mt-2.5 flex flex-col gap-2">
              {hero.bonus.map((b) => (
                <li key={b} className="flex items-start gap-2.5 text-[15px] leading-[1.5] font-medium text-[var(--natal-cream)] lg:text-[16px]">
                  <Image
                    src="/lp-12/laco-champagne.webp"
                    alt=""
                    width={1146}
                    height={1135}
                    sizes="24px"
                    className="mt-px h-[22px] w-[22px] shrink-0"
                  />
                  {b}
                </li>
              ))}
            </ul>
            </div>
          </div>

          <div className="mt-4 lg:mt-0 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-start">
            <NatalGift variant={variant} fields={fields} submitLabel={cta} />
          </div>
        </div>
      </div>
    </section>
  );
}
