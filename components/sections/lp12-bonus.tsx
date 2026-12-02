import Lp12Cta from "@/components/sections/lp12-cta";
import { NatalObject } from "@/components/ui/natal-ornament";
import ScrollFade from "@/components/ui/scroll-fade";
import { content } from "@/lib/content";

const { hero } = content.natal;
const [bonusAlpha, bonusCardapio] = hero.bonus;

// Valor monumental tirado do próprio texto do bônus ("cerca de R$ 2.500").
const VALOR = bonusAlpha.match(/R\$\s?[\d.]+/)?.[0] ?? "";

function highlight(text: string, word: string) {
  const i = text.indexOf(word);
  if (i < 0) return text;
  return (
    <>
      {text.slice(0, i)}
      <strong className="natal-bonus-word">{word}</strong>
      {text.slice(i + word.length)}
    </>
  );
}

// Bônus 1 (creme, presente) e bônus 2 (vermelho, laço), com "Você ainda leva:"
// como título dos dois. No manual as cores eram invertidas; aqui seguem a
// alternância vermelho → creme da página.
export default function Lp12Bonus() {
  return (
    <>
      <section aria-labelledby="lp12-bonus" className="natal-ivory relative overflow-hidden px-5 py-14 sm:px-8 md:py-24">
        <NatalObject
          src="/lp-12/presente-veludo-vermelho.webp"
          width={1023}
          height={1088}
          sizes="(min-width: 1024px) 420px, 200px"
          className="natal-bonus-presente"
        />
        <ScrollFade className="relative z-[2] mx-auto max-w-[1220px] lg:pr-[440px]">
          <h2 id="lp12-bonus" className="natal-eyebrow-title">
            {hero.bonusTitle}
          </h2>
          <p aria-hidden="true" className="natal-bonus-value">
            {VALOR}
          </p>
          <p className="mt-5 max-w-[620px] text-[18px] leading-[1.55] text-[#2A0A06] md:text-[22px]">
            {bonusAlpha}
          </p>
          <Lp12Cta id="bonus-alpha" align="left" />
        </ScrollFade>
      </section>

      <section aria-label={bonusCardapio} className="natal-cinematic relative overflow-hidden px-5 py-14 sm:px-8 md:py-24">
        <NatalObject
          src="/lp-12/laco-champagne.webp"
          width={1146}
          height={1135}
          sizes="(min-width: 1024px) 360px, 180px"
          className="natal-bonus-laco"
        />
        <ScrollFade className="relative z-[2] mx-auto max-w-[1220px] lg:pl-[420px]">
          <div aria-hidden="true" className="mb-6 h-px w-14 bg-[var(--natal-champagne)]" />
          <p className="max-w-[640px] text-[22px] leading-[1.45] text-[var(--natal-cream)] md:text-[30px]">
            {highlight(bonusCardapio, "CardápioWeb")}
          </p>
          <Lp12Cta id="bonus-cardapio" align="left" />
        </ScrollFade>
      </section>
    </>
  );
}
