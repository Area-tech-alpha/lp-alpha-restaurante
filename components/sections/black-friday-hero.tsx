import Image from "next/image";
import { Check } from "lucide-react";
import AlphaMark from "@/components/ui/alpha-mark";
import { NatalObject } from "@/components/ui/natal-ornament";
import LeadForm from "@/components/lead-form";
import { renderHeadline } from "@/components/sections/lp-hero";
import { content } from "@/lib/content";

type Hero = {
  title: string;
  subtitle: string;
  submitLabel: string;
  bonusTitle: string;
  bonus: readonly string[];
  bonusVisible?: boolean;
  formNote?: string;
};

// Faturamento do maior para o menor, como na lp-09.
const fields = {
  faturamento: { options: [...content.form.fields.faturamento.options].reverse() },
};

// Mobile: título → bônus (se visíveis, compactos) → form.
// Desktop: título e bônus à esquerda, form à direita.
// natal (lp-13): bônus só no desktop com laço no lugar do check, presente atrás do card
// e símbolo da Alpha no fundo; enfeites só a partir de 1024px.
export default function BlackFridayHero({
  variant,
  hero = content.blackFriday.hero,
  natal = false,
}: {
  variant: string;
  hero?: Hero;
  natal?: boolean;
}) {
  const bonusVisible = natal || hero.bonusVisible;
  return (
    <section
      aria-labelledby="bf-titulo"
      className={`relative overflow-hidden bg-lp-off px-4 pt-5 pb-14 sm:px-6 md:pt-14 md:pb-20 ${natal ? "bfn-hero" : ""}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-lp-gold-2/15 blur-3xl"
      />
      {natal && <AlphaMark className="bfn-mark" />}
      <div className={`relative ${natal ? "isolate " : ""}mx-auto grid max-w-[1180px] grid-cols-1 gap-5 md:grid-cols-[1.1fr_1fr] md:gap-x-14 md:gap-y-8 ${natal ? "bfn-grid" : ""}`}>
        <div className={`md:col-start-1 md:row-start-1 md:self-center ${bonusVisible ? "" : "md:row-span-2"} ${natal ? "bfn-texto" : ""}`}>
          <h1
            id="bf-titulo"
            className={`font-lp-display text-[26px] leading-[1.15] font-semibold text-lp-ink sm:text-[36px] md:text-[clamp(2.6rem,3.6vw,3.9rem)] md:leading-[1.1] ${natal ? "bfn-h1" : ""}`}
          >
            {renderHeadline(hero.title)}
          </h1>
          <h2 className={`mt-3 max-w-[560px] text-[15.5px] leading-[1.5] font-normal text-lp-text-muted md:mt-5 md:text-[20px] ${natal ? "bfn-h2" : ""}`}>
            {hero.subtitle}
          </h2>
        </div>

        {bonusVisible && (
          <div className={`md:col-start-1 md:row-start-2 ${natal ? "hidden lg:block" : ""}`}>
            <h3 className="font-lp-heading text-xs font-bold tracking-[.08em] text-lp-gold-2 uppercase md:text-sm">
              {hero.bonusTitle}
            </h3>
            <ul className="mt-2 flex flex-col gap-1.5 md:mt-3 md:gap-3">
              {hero.bonus.map((b) => (
                <li
                  key={b}
                  className="flex gap-2 rounded-xl border border-lp-border bg-lp-white px-3 py-2 text-[13px] leading-[1.35] text-lp-ink md:gap-3 md:rounded-2xl md:p-4 md:text-[15px] md:leading-[1.45]"
                >
                  {natal ? (
                    <Image
                      src="/lp-13/laco-dourado-alpha.webp"
                      alt=""
                      width={1146}
                      height={1135}
                      sizes="26px"
                      className="bfn-laco h-[26px] w-[26px] shrink-0"
                    />
                  ) : (
                    <Check aria-hidden="true" className="mt-px h-4 w-4 shrink-0 text-lp-gold-2 md:mt-0.5 md:h-5 md:w-5" />
                  )}
                  {b}
                </li>
              ))}
            </ul>
          </div>
        )}

        <div
          id="formulario"
          data-section="form"
          className={`${natal ? "relative md:self-start " : ""}scroll-mt-28 rounded-[22px] border border-lp-border-gold bg-lp-panel p-4 shadow-[0_20px_60px_rgba(245,166,35,0.12)] sm:p-[26px] md:col-start-2 md:row-span-2 md:row-start-1`}
        >
          {natal && (
            <NatalObject
              src="/lp-13/presente-veludo-preto.webp"
              width={1023}
              height={1088}
              sizes="250px"
              priority
              className="bfn-presente"
            />
          )}
          {/* Celular (mobileDecor): presente abaixo do card, lazy (fora da 1ª tela). */}
          {natal && (
            <NatalObject
              src="/lp-13/presente-veludo-preto.webp"
              width={1023}
              height={1088}
              sizes="170px"
              className="bfn-presente-m"
            />
          )}
          <LeadForm variant={variant} fields={fields} submitLabel={hero.submitLabel} />
          {hero.formNote && (
            <p className="mt-3 text-center text-[12.5px] leading-[1.5] text-lp-text-dim">{hero.formNote}</p>
          )}
        </div>
      </div>
    </section>
  );
}
