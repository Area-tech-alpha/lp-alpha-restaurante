import Image from "next/image";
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
// esquerda e form à direita. Celular: logo → H1 → form → H2 → presente menor.
export default function Lp12Hero({ variant }: { variant: string }) {
  return (
    <section
      aria-labelledby="lp12-titulo"
      className="natal-hero natal-cinematic relative overflow-hidden px-5 pt-4 pb-[210px] sm:px-8 lg:px-[110px] lg:pt-6 lg:pb-20"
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

      <div className="relative z-[2] mx-auto max-w-[1220px]">
        <div className="border-b border-[rgba(255,241,216,0.18)] pb-4 lg:pb-7">
          <Image
            src="/lp-12/logo-natalalpha-creme.webp"
            alt="Natal Alpha"
            width={640}
            height={132}
            priority
            sizes="(min-width: 1024px) 184px, 140px"
            className="h-auto w-[140px] lg:w-[184px]"
          />
        </div>

        <div className="mt-6 grid grid-cols-1 gap-y-7 lg:mt-12 lg:grid-cols-[minmax(0,1fr)_400px] lg:grid-rows-[auto_1fr] lg:gap-x-16">
          <div className="lg:col-start-1 lg:row-start-1">
            <h1 id="lp12-titulo" className="text-[var(--natal-cream)]">
              <span className="natal-offer">{renderItalics(title.marked, "natal-offer-italic")}</span>{" "}
              <span className="natal-offer-rest">{title.after.trim()}</span>
            </h1>
          </div>

          <h2 className="order-3 max-w-[520px] text-[16px] leading-[1.6] font-normal text-[var(--natal-cream-soft)] lg:order-none lg:col-start-1 lg:row-start-2 lg:text-[18px]">
            {hero.subtitle}
          </h2>

          <div className="order-2 lg:order-none lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-start">
            <NatalGift variant={variant} fields={fields} submitLabel={cta} />
          </div>
        </div>
      </div>
    </section>
  );
}
